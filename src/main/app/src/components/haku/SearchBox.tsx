import React, { useCallback, useMemo, useState } from 'react';

import {
  Box,
  AutocompleteRenderGroupParams,
  AutocompleteRenderInputParams,
  Typography,
  Paper,
  Tooltip,
  Autocomplete,
  useMediaQuery,
} from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { OphInput } from '@opetushallitus/oph-design-system';
import { TFunction } from 'i18next';
import { identity, isString, omit, size } from 'lodash-es';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { match } from 'ts-pattern';

import { colors } from '#/src/colors';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { useAutocompleteOptions } from '#/src/hooks/useAutocompleteOptions';
import { styled } from '#/src/theme';
import { AutocompleteOption } from '#/src/types/common';

import { getToteutustenTarjoajat } from './hakutulos/hakutulosKortit/getToteutustenTarjoajat';
import { useAutoComplete, useSearch } from './hakutulosHooks';
import { SearchButton } from './SearchButton';

const checkIsKeywordValid = (word: string) => size(word) === 0 || size(word) > 2;

const createRenderOption = (t: TFunction, highlightedLink: string | null) => {
  return function KonfoAutocompleteOption(
    props: React.HTMLAttributes<HTMLLIElement>,
    option: AutocompleteOption
  ) {
    const isHighlighted = option.link === highlightedLink;
    const liProps = omit(props, isHighlighted ? ['key', 'aria-selected'] : ['key']);
    return (
      <li
        key={option.link}
        {...liProps}
        style={{
          ...(liProps as { style?: React.CSSProperties }).style,
          display: 'block',
        }}>
        <Box role="presentation">{option.label}</Box>
        {match(option)
          .with({ type: 'koulutus' }, (k) => {
            const tarjoajatText = getToteutustenTarjoajat(t, k.toteutustenTarjoajat);
            return tarjoajatText ? (
              <Box
                display="flex"
                alignItems="center"
                flexDirection="row"
                role="presentation">
                <MaterialIcon variant="outlined" icon="home_work" role="presentation" />
                <Typography pl={1} variant="body2" role="presentation">
                  {tarjoajatText}
                </Typography>
              </Box>
            ) : null;
          })
          .otherwise(() => null)}
      </li>
    );
  };
};

// Hakukenttä oph-design-systemin oletustyyleillä. Rajaa-painike (ja kapeilla näytöillä
// hakupainike) on kentän sisällä Autocompleten tyhjennyspainikkeen jälkeen.
const SearchInput = styled(OphInput)(({ theme }) => ({
  // Autocomplete lisää outlined-kentälle oman paddingin, varaa oikealle tilaa absoluuttisesti
  // sijoitetulle tyhjennyspainikkeelle ja rivittää sisällön (monivalintojen chipeille).
  // Palautetaan oph-design-systemin oletuspaddingit ja pidetään kaikki samalla rivillä.
  // &&&& ohittaa Autocompleten omat, tarkemmat säännöt.
  '&&&&': {
    padding: 0,
    paddingRight: theme.spacing(1),
    flexWrap: 'nowrap',
  },
  '&&&& .MuiAutocomplete-input': {
    padding: theme.spacing(1.5, 2),
  },
  // Tyhjennyspainike normaaliin virtaan, jotta järjestys on: teksti, tyhjennyspainike,
  // rajaa-painike
  '& .MuiAutocomplete-endAdornment': {
    position: 'static',
    transform: 'none',
    marginRight: theme.spacing(1),
  },
}));

// Kenttä ja hakupainike vierekkäin. stretch: hakupainike venyy hakukentän korkuiseksi.
const SEARCH_FORM_SX = {
  display: 'flex',
  width: '100%',
  alignItems: 'stretch',
  gap: 2,
  backgroundColor: 'transparent',
  boxShadow: 'none',
} as const;

const createRenderInput = (
  t: TFunction,
  descriptionId: string,
  // Kentän sisään Autocompleten tyhjennyspainikkeen jälkeen sijoitettava sisältö
  endAdornment: React.ReactNode,
  // Kentän nimeävän elementin id. Ilman sitä kenttä nimetään aria-labelilla.
  labelledBy?: string
) => {
  return function KonfoAutocompleteInput(params: AutocompleteRenderInputParams) {
    const { InputProps, inputProps: paramInputProps } = params;
    const rest = omit(params, ['InputProps', 'InputLabelProps', 'inputProps']);
    // MUI passes aria-activedescendant="" when no option is highlighted; empty string
    // causes getElementById("") errors in Firefox
    const inputProps =
      paramInputProps['aria-activedescendant'] === ''
        ? omit(paramInputProps, 'aria-activedescendant')
        : paramInputProps;
    return (
      <SearchInput
        type="text"
        name="keyword"
        placeholder={t('haku.hakusana')}
        {...InputProps}
        {...rest}
        endAdornment={
          endAdornment ? (
            <>
              {InputProps.endAdornment}
              {endAdornment}
            </>
          ) : (
            InputProps.endAdornment
          )
        }
        inputProps={{
          ...inputProps,
          'aria-describedby': descriptionId,
          ...(labelledBy
            ? { 'aria-labelledby': labelledBy }
            : { 'aria-label': t('haku.kehoite') }),
        }}
      />
    );
  };
};

const AutocompleteGroupList = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  '&[data-title]::before': {
    content: 'attr(data-title)',
    display: 'block',
    fontWeight: 'bold',
    padding: theme.spacing(1),
    borderTop: `1px solid ${colors.grey500}`,
    borderBottom: `1px solid ${colors.grey500}`,
  },
}));

const getTranslationKey = (entity: string) =>
  match(entity)
    .with('koulutus', () => 'haku.koulutukset')
    .with('oppilaitos', () => 'haku.oppilaitokset')
    .otherwise(() => '');

const createRenderAutocompleteGroup = (t: TFunction) => {
  return function KonfoAutocompleteGroup({
    key,
    group,
    children,
  }: AutocompleteRenderGroupParams) {
    const title = t(getTranslationKey(group));
    return (
      <li key={key}>
        <AutocompleteGroupList role="group" aria-label={title} data-title={title}>
          {children}
        </AutocompleteGroupList>
      </li>
    );
  };
};

// Hakukenttä automaattisine ehdotuksineen ja hakupainike. Haku tehdään hakusivulla.
export const SearchBox = ({
  inputEndAdornment = null,
  searchButtonInInput = false,
  labelledBy,
}: {
  // Kentän sisään Autocompleten tyhjennyspainikkeen jälkeen sijoitettava sisältö
  inputEndAdornment?: React.ReactNode;
  // Hakupainike kentän sisään (inputEndAdornmentin jälkeen) kentän perään sijoittamisen sijaan
  searchButtonInInput?: boolean;
  // Hakukentän nimeävän elementin (otsikon tai labelin) id
  labelledBy?: string;
}) => {
  const { t } = useTranslation();

  const { draftKeyword, goToSearchPage, setKeyword, setDraftKeyword } = useSearch();
  const doSearch = useCallback(
    (phrase: string) => {
      setKeyword(phrase);
      goToSearchPage();
    },
    [setKeyword, goToSearchPage]
  );

  const { setSearchPhraseDebounced, isFetching, data } = useAutoComplete();

  const [highlightedLabel, setHighlightedLabel] = useState('');
  const [highlightedLink, setHighlightedLink] = useState<string | null>(null);
  const isKeywordValid = checkIsKeywordValid(draftKeyword);

  // Isoilla näytöillä tekstillinen Etsi-painike, kapeilla pelkkä suurennuslasi
  const mdUp = useMediaQuery((muiTheme) => muiTheme.breakpoints.up('md'));

  const searchButton = (
    <SearchButton
      isKeywordValid={isKeywordValid}
      mdUp={mdUp}
      label={t('haku.hae-koulutuksia')}
    />
  );

  const koulutusOptions = useAutocompleteOptions(
    draftKeyword,
    'koulutus',
    t,
    data?.koulutukset
  );
  const oppilaitosOptions = useAutocompleteOptions(
    draftKeyword,
    'oppilaitos',
    t,
    data?.oppilaitokset
  );

  const allHits = useMemo(
    () => [...koulutusOptions, ...oppilaitosOptions],
    [koulutusOptions, oppilaitosOptions]
  );

  const navigate = useNavigate();

  const hintId = 'searchbox-autocomplete-hint';
  const minLengthHintId = 'searchbox-min-length-hint';

  return (
    <Paper
      component="form"
      onSubmit={(event: React.ChangeEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const keywordValue = formData.get('keyword')?.toString() ?? '';
        doSearch(keywordValue);
      }}
      sx={SEARCH_FORM_SX}
      elevation={4}>
      <span role="status" aria-live="polite" aria-atomic="true" style={visuallyHidden}>
        {highlightedLabel}
      </span>
      <span id={hintId} style={visuallyHidden}>
        {t('haku.ehdotus-navigoi-sivulle')}
      </span>
      {/* Liian lyhyen hakusanan ohje ruudunlukijalle: luetaan sen ilmestyessä (status) ja
          kentän kuvauksena. Näkyvä ohje on tooltipissa, joka ei nimeä kenttää (describeChild). */}
      <span id={minLengthHintId} role="status" style={visuallyHidden}>
        {isKeywordValid ? '' : t('haku.syota-ainakin-kolme-merkkia')}
      </span>
      <Tooltip
        placement="bottom-start"
        open={!isKeywordValid}
        describeChild
        title={t('haku.syota-ainakin-kolme-merkkia') || ''}>
        <Autocomplete
          id="searchbox-input"
          fullWidth={true}
          disablePortal={true}
          inputValue={draftKeyword}
          freeSolo={true}
          options={allHits}
          filterOptions={identity}
          noOptionsText={t('haku.ei-ehdotuksia')}
          loadingText={t('haku.lataus-käynnissä')}
          loading={isFetching}
          groupBy={(option) => option.type}
          clearText={t('haku.tyhjenna-hakuehto')}
          slotProps={{
            clearIndicator: {
              tabIndex: 0,
              sx: (muiTheme) => ({
                '&.Mui-focusVisible': {
                  backgroundColor: muiTheme.palette.action.hover,
                },
              }),
            },
          }}
          onHighlightChange={(_e, option) => {
            const isNull = option === null || isString(option);
            setHighlightedLabel(isNull ? '' : option.label);
            setHighlightedLink(isNull ? null : option.link);
          }}
          onChange={(_e, val) => {
            if (!isString(val) && val?.link) {
              navigate(val.link);
            }
          }}
          onInputChange={(_e, newInputValue, reason) => {
            if (reason === 'clear' || reason === 'input') {
              setDraftKeyword(newInputValue);
              setSearchPhraseDebounced(newInputValue);
            }
          }}
          renderGroup={createRenderAutocompleteGroup(t)}
          renderOption={createRenderOption(t, highlightedLink)}
          renderInput={createRenderInput(
            t,
            isKeywordValid ? hintId : `${minLengthHintId} ${hintId}`,
            searchButtonInInput ? (
              <>
                {inputEndAdornment}
                {searchButton}
              </>
            ) : (
              inputEndAdornment
            ),
            labelledBy
          )}
        />
      </Tooltip>
      {!searchButtonInInput && searchButton}
    </Paper>
  );
};
