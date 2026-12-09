import React, { useState, useCallback, useMemo, SyntheticEvent } from 'react';

import {
  Button,
  Card,
  CardContent,
  Grid,
  Paper,
  InputBase,
  Typography,
  Link,
} from '@mui/material';
import { isEmpty, trim } from 'lodash-es';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { colors } from '#/src/colors';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { Murupolku } from '#/src/components/common/Murupolku';
import { SmartLink } from '#/src/components/common/SmartLink';
import { MuiFlatPagination } from '#/src/components/MuiFlatPagination';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { useContentful } from '#/src/hooks/useContentful';
import { styled } from '#/src/theme';
import { konfoPath } from '#/src/tools/paths';
import { useUrlParams } from '#/src/tools/useUrlParams';
import { ContentfulSivu } from '#/src/types/ContentfulTypes';

import { Preview } from './Preview';

const PREFIX = 'Sisaltohaku';

const classes = {
  paper: `${PREFIX}-paper`,
  input: `${PREFIX}-input`,
  iconButton: `${PREFIX}-iconButton`,
};

const StyledGrid = styled(Grid)({
  marginTop: '40px',
  [`& .${classes.paper}`]: {
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    border: '1px solid #B2B2B2',
    borderRadius: '2px',
    paddingLeft: '20px',
    backgroundColor: colors.white,
  },
  [`& .${classes.input}`]: {
    borderRadius: 0,
    flex: 1,
  },
  [`& .${classes.iconButton}`]: {
    minHeight: '60px',
    minWidth: '60px',
    borderRadius: 0,
  },
});

type ResultProps = {
  id: string;
  url: string;
  sivu: ContentfulSivu;
};

const Result = ({ id, url, sivu }: ResultProps) => {
  return (
    <Grid size={{ xs: 12 }} key={id}>
      <SmartLink href={url}>
        <Card>
          <CardContent>
            <Typography component="h4" variant="h4">
              {sivu.name}
            </Typography>
            <br />
            <Typography variant="subtitle1" color="textSecondary">
              {sivu.description || <Preview markdown={sivu.content} />}
            </Typography>
          </CardContent>
        </Card>
      </SmartLink>
    </Grid>
  );
};

const PAGESIZE = 10;
const asKeywords = (s: string) => s.toLowerCase().split(/[ ,]+/);

export const Sisaltohaku = () => {
  const { data, forwardTo, isLoading } = useContentful();
  const { t, i18n } = useTranslation();

  const navigate = useNavigate();

  const { sivu } = data;
  const { search: urlSearch } = useUrlParams();
  const hakusana = trim(urlSearch.hakusana as string);

  // Tulokset johdetaan URL:n hakusanasta ja Contentful-datasta, jotta ne päivittyvät, kun data
  // latautuu (suoraan hakusanalliseen osoitteeseen tultaessa data ei ole vielä ensimmäisellä
  // renderöinnillä saatavilla).
  const results = useMemo(() => {
    const keywords = asKeywords(hakusana);
    if (isEmpty(keywords)) {
      return [];
    }
    return Object.entries(sivu)
      .filter(([key, { id }]: any) => key === id)
      .map(([_key, { id, sideContent, content }]: any) => ({
        id: id,
        content: (content + (sideContent || '')).toLowerCase(),
      }))
      .filter(({ content }) => keywords.find((kw) => content.includes(kw)));
  }, [sivu, hakusana]);

  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState(hakusana);

  // Hakusana voi vaihtua myös sivun ulkopuolelta (esim. sivupaneelin haku), jolloin päivitetään
  // hakukenttä ja palataan tulosten ensimmäiselle sivulle
  const [prevHakusana, setPrevHakusana] = useState(hakusana);
  if (hakusana !== prevHakusana) {
    setPrevHakusana(hakusana);
    setSearch(hakusana);
    setOffset(0);
  }

  const doSearch = useCallback(
    (event: SyntheticEvent) => {
      event?.preventDefault();
      navigate(
        konfoPath(
          i18n.language,
          `/sisaltohaku/?hakusana=${encodeURIComponent(trim(search))}`
        )
      );
      setOffset(0);
    },
    [i18n, navigate, search]
  );

  const activeSearch = hakusana !== '';
  const pagination = (results || []).length > PAGESIZE;
  const paginate = () =>
    pagination ? results.slice(offset, PAGESIZE + offset) : results;

  return (
    <WithSideMargins>
      <StyledGrid
        container
        direction="row"
        justifyContent="center"
        spacing={2}
        alignItems="center">
        <Grid size={{ xs: 12 }}>
          <Murupolku path={[{ name: t('sisaltohaku.otsikko') }]} />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <label htmlFor="sisaltohaku-search-input" id="sisaltohaku-search-label">
            {t('sidebar.etsi-tietoa-opintopolusta')}:
          </label>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Paper
            component="form"
            onSubmit={doSearch}
            elevation={0}
            className={classes.paper}>
            <InputBase
              className={classes.input}
              value={search}
              onKeyDown={(event) => event.key === 'Enter' && doSearch(event)}
              onChange={({ target }) => setSearch(target.value)}
              inputProps={{
                'aria-labelledby': 'sisaltohaku-search-label',
                id: 'sisaltohaku-search-input',
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              className={classes.iconButton}
              aria-label={t('sidebar.etsi-tietoa-opintopolusta')}>
              <MaterialIcon icon="search" />
            </Button>
          </Paper>
        </Grid>
        {activeSearch && isEmpty(results) ? (
          isLoading ? null : (
            <React.Fragment>
              <Grid size={{ xs: 12 }}>
                <h1>{t('sisaltohaku.eituloksia')}</h1>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <span>{t('sisaltohaku.summary', { hakusana: hakusana || '' })}</span>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Link underline="always" href="/">
                  {t('sisaltohaku.takaisin')}
                </Link>
              </Grid>
            </React.Fragment>
          )
        ) : (
          <>
            {paginate().map(({ id }) => {
              const s = sivu[id];
              return <Result id={id} key={id} url={forwardTo(s.id)} sivu={s} />;
            })}
            {pagination && (
              <MuiFlatPagination
                limit={PAGESIZE}
                offset={offset}
                total={results.length}
                onClick={(_, newOffset) => setOffset(newOffset)}
              />
            )}
          </>
        )}
      </StyledGrid>
    </WithSideMargins>
  );
};
