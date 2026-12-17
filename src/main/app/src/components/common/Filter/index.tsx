import React, { useState, useRef, useEffect } from 'react';

import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import Select, {
  components,
  GroupBase,
  StylesConfig,
  OptionProps as RSOptionProps,
  DropdownIndicatorProps as RSDropdownIndicatorProps,
} from 'react-select';
import { P, match } from 'ts-pattern';

import { colors } from '#/src/colors';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { useConfig } from '#/src/config';
import { focusRing } from '#/src/theme';
import { localizeIfNimiObject, translateRajainItem } from '#/src/tools/localization';
import { TODOType } from '#/src/types/common';
import { RajainItem, isCheckboxRajainId } from '#/src/types/SuodatinTypes';

import {
  SuodatinAccordion,
  SuodatinAccordionDetails,
  SuodatinAccordionSummary,
  SuodatinListItemButton,
} from './CustomizedMuiComponents';
import { isIndeterminate } from './isIndeterminate';
import { SummaryContent } from './SummaryContent';
import { KonfoCheckbox } from '../KonfoCheckbox';
import { LabelTooltip } from '../LabelTooltip';

const HIDE_NOT_EXPANDED_AMOUNT = 5;

type OptionType = {
  label: string;
  checked?: boolean;
  id?: string;
};

type OptionsType = Array<OptionType>;

type Styles = StylesConfig<OptionType, false, GroupBase<OptionType>>;
const customStyles: Styles = {
  control: (provided, { isFocused }) => ({
    ...provided,
    minHeight: '34px',
    borderRadius: '2px',
    cursor: 'text',
    borderColor: isFocused ? colors.brandGreen : colors.grey600,
    '&:hover': {
      borderColor: isFocused ? colors.brandGreen : colors.grey700,
    },
  }),
  placeholder: (provided) => ({
    ...provided,
    color: colors.grey700,
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    color: colors.grey700,
    '&:hover': {
      color: colors.green900,
    },
  }),
  indicatorSeparator: (provided) => ({
    ...provided,
    display: 'none',
  }),
  indicatorsContainer: (provided) => ({
    ...provided,
    padding: '6px',
  }),
};

const LoadingIndicator = () => <CircularProgress size={25} color="inherit" />;

type DropdownIndicatorProps = RSDropdownIndicatorProps<
  OptionType,
  false,
  GroupBase<OptionType>
>;
const DropdownIndicator = (props: DropdownIndicatorProps) => (
  <components.DropdownIndicator {...props}>
    <MaterialIcon icon="search" aria-hidden={true} focusable="false" />
  </components.DropdownIndicator>
);

type OptionProps = RSOptionProps<OptionType, false, GroupBase<OptionType>>;

const Option = React.forwardRef(
  ({ data, innerProps, isFocused }: OptionProps, ref: any) => {
    // innerProps contain interaction functions e.g. onClick

    return (
      <ListItem key={data?.id} disablePadding>
        <SuodatinListItemButton
          ref={ref}
          {...innerProps}
          dense
          disableGutters
          selected={isFocused}>
          <KonfoCheckbox
            checked={data?.checked}
            disableRipple
            role="presentation"
            style={{ pointerEvents: 'none' }}
          />
          {data?.label}
        </SuodatinListItemButton>
      </ListItem>
    );
  }
);

const checkboxValuePattern = {
  count: P.number,
  id: P.string,
  nimi: P.optional(P._),
  checked: P.boolean,
};

const alakoodit = (rajainItem: RajainItem) =>
  match(rajainItem)
    .with(
      {
        alakoodit: P.select(
          P.array({ ...checkboxValuePattern, rajainId: P.when(isCheckboxRajainId) })
        ),
      },
      (koodit) =>
        koodit.map((alakoodi) => ({
          count: alakoodi.count,
          rajainId: alakoodi.rajainId,
          id: alakoodi.id,
          nimi: alakoodi.nimi,
          checked: alakoodi.checked,
        }))
    )
    .otherwise(() => []);

type CheckboxProps = {
  value: RajainItem;
  isCountVisible?: boolean;
  onChange: (v: RajainItem) => void;
  indented?: boolean;
  expandButton?: React.JSX.Element;
  disabled?: boolean;
  additionalInfo?: string;
};

const useTooltipDefaultTranslation = (id: string) => {
  const { t, i18n } = useTranslation();
  const translationKey = `haku.${id}-tooltip`;
  return i18n.exists(translationKey) ? t(translationKey) : null;
};

export const FilterCheckbox = ({
  onChange,
  indented,
  isCountVisible,
  value,
  expandButton,
  disabled,
  additionalInfo,
}: CheckboxProps) => {
  const { count, id, checked } = match(value)
    .with(checkboxValuePattern, (v) => ({
      count: v.count,
      id: v.id,
      checked: v.checked,
    }))
    .run();

  const labelId = `filter-list-label-${id}`;
  const countId = `filter-list-count-${id}`;

  const { t } = useTranslation();

  const defaultTooltipText = useTooltipDefaultTranslation(id);
  const tooltipText = additionalInfo ?? defaultTooltipText;

  // Rivi on itse checkbox (role="checkbox"). Sen sisällä ei saa olla muita interaktiivisia
  // elementtejä, joten lisätietopainike ja alarajainten avauspainike ovat rivin vieressä.
  return (
    <ListItem key={id} disablePadding>
      <SuodatinListItemButton
        dense
        disableGutters
        onClick={() => onChange(value)}
        disabled={disabled}
        role="checkbox"
        aria-checked={isIndeterminate(value) ? 'mixed' : checked}
        aria-labelledby={labelId}
        aria-describedby={isCountVisible ? countId : undefined}
        tabIndex={0}
        sx={{
          // Lisäpadding antaa hover-/fokusreunukselle tilaa. Negatiivinen margin kumoaa sen,
          // jotta sisältö pysyy linjassa muun rajainsisällön kanssa.
          marginLeft: indented ? '10px' : '-6px', // sisennys 16px - 6px
          marginRight: '-6px',
          paddingLeft: '8px',
          paddingRight: '8px',
          '&:focus-visible': {
            boxShadow: `0 0 0 2px ${colors.grey700}`,
          },
        }}>
        {/* Pelkkä visuaalinen checkbox: inert, jotta se ei ole fokusoitava eikä näy
            ruudunlukijalle sisäkkäisenä checkboxina. Klikkaus menee rivin painikkeelle. */}
        <ListItemIcon inert aria-hidden="true">
          <KonfoCheckbox
            edge="start"
            checked={checked}
            indeterminateIcon={
              <MaterialIcon variant="outlined" icon="indeterminate_check_box" />
            }
            indeterminate={isIndeterminate(value)}
            tabIndex={-1}
            disableRipple
            slotProps={{ input: { 'aria-labelledby': labelId } }}
          />
        </ListItemIcon>
        <ListItemText
          id={labelId}
          slotProps={{ primary: { variant: 'body2' } }}
          primary={translateRajainItem(value, t)}
        />
      </SuodatinListItemButton>
      {tooltipText && (
        <Box paddingLeft={1}>
          <LabelTooltip title={tooltipText} />
        </Box>
      )}
      {expandButton && <Box paddingLeft={1}>{expandButton}</Box>}
      {/* Määrä on rivin lopussa, jotta määrät ovat linjassa. Ruudunlukija lukee sen checkboxin
          kuvauksena (aria-describedby). */}
      {isCountVisible && (
        <Typography
          id={countId}
          marginLeft={1}
          variant="body2">{`(${count})`}</Typography>
      )}
    </ListItem>
  );
};

const FilterCheckboxGroup = ({
  defaultExpandAlakoodit,
  isCountVisible,
  onChange,
  value,
}: {
  defaultExpandAlakoodit: boolean;
  onChange: (v: RajainItem) => void;
  value: RajainItem;
  isCountVisible?: boolean;
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(defaultExpandAlakoodit);
  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  return (
    <>
      <FilterCheckbox
        value={value}
        onChange={onChange}
        isCountVisible={isCountVisible}
        expandButton={
          <IconButton
            size="small"
            // Fokusrengas määritellään tässä eikä teemassa, koska rajaimia käytetään myös
            // oph-design-systemin teemaa käyttävillä sivuilla, joissa sitä ei ole
            sx={{
              '&.Mui-focusVisible': { outline: 'none', boxShadow: focusRing.onLight },
            }}
            aria-expanded={isOpen}
            aria-label={`${localizeIfNimiObject(value)} ${t('haku.nayta-lisarajaimet')}`}
            onClick={handleToggle}
            onFocus={(e) => {
              e.stopPropagation();
            }}
            data-testid={`show-more-${value.id}`}>
            <MaterialIcon icon={isOpen ? 'expand_less' : 'expand_more'} />
          </IconButton>
        }
      />
      {isOpen &&
        alakoodit(value).map((v) => (
          <FilterCheckbox
            key={v.id}
            value={{ ...v }}
            onChange={onChange}
            indented
            isCountVisible={isCountVisible}
          />
        ))}
    </>
  );
};

type Props = {
  name: string;
  testId?: string;
  expanded?: boolean;
  elevation?: number;
  displaySelected?: boolean;
  summaryHidden?: boolean;
  expandValues?: boolean;
  defaultExpandAlakoodit?: boolean;
  onFocus?: () => void;
  onHide?: () => void;
  rajainItems: Array<RajainItem>;
  onItemChange: (value: TODOType) => void;
  options?: OptionsType;
  optionsLoading?: boolean;
  labelText?: string;
  additionalContent?: React.JSX.Element;
  isCountVisible?: boolean;
};

// NOTE: Do *not* put redux code here, this component is used both with and without
export const Filter = ({
  name,
  testId,
  expanded,
  elevation = 0,
  // display selected kertoo että näytetään infoa valituista,
  // summaryHidden kertoo että näytetään mutta ei haluta näyttää tekstiä
  // TODO: Liikaa boolean propseja -> huono komponenttirajapinta
  displaySelected = false,
  summaryHidden = false,
  rajainItems,
  onItemChange,
  options,
  optionsLoading,
  labelText,
  additionalContent,
  expandValues = false,
  defaultExpandAlakoodit = false,
  onFocus,
  onHide,
  isCountVisible: isCountVisibleProp = true,
}: Props) => {
  const { t } = useTranslation();
  const [hideRest, setHideRest] = useState(expandValues);
  const inputRef = useRef<any>(null);
  const usedName = [name, rajainItems.length === 0 && '(0)'].filter(Boolean).join(' ');

  const config = useConfig();
  const isCountVisible = isCountVisibleProp && config?.naytaFiltterienHakutulosLuvut;

  const panelBase = (testId || name).toString().replace(/\+/g, '-').toLowerCase();
  const headerId = `${panelBase}-summary`;
  const contentId = `${panelBase}-region`;
  const selectId = `${panelBase}-district-search`;
  const selectLabelId = `${selectId}-label`;

  useEffect(() => {
    if (expanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [expanded]);

  return (
    <SuodatinAccordion
      disabled={rajainItems.length === 0}
      data-testid={testId}
      elevation={elevation}
      defaultExpanded={expanded}
      square>
      {!summaryHidden && (
        <SuodatinAccordionSummary
          id={headerId}
          aria-controls={contentId}
          expandIcon={<MaterialIcon icon="expand_more" />}>
          <SummaryContent
            filterName={usedName}
            values={rajainItems}
            displaySelected={displaySelected}
          />
        </SuodatinAccordionSummary>
      )}
      {/* MUI:n Accordion antaa sisältöalueelle (region) id:n ja aria-labelledby:n otsikon
          (AccordionSummary) id:stä ja aria-controls:sta */}
      <SuodatinAccordionDetails {...(summaryHidden && { style: { padding: 0 } })}>
        <Grid container direction="column" wrap="nowrap">
          {additionalContent}
          {options && rajainItems.length > HIDE_NOT_EXPANDED_AMOUNT && (
            <Grid style={{ padding: '20px 0', zIndex: 2 }}>
              <label
                htmlFor={selectId}
                id={selectLabelId}
                style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>
                {labelText || t('haku.etsi')}
              </label>

              <Select
                inputId={selectId}
                aria-labelledby={selectLabelId}
                ref={inputRef}
                components={{ DropdownIndicator, LoadingIndicator, Option }}
                styles={customStyles}
                value={[]}
                isLoading={optionsLoading}
                name="district-search"
                options={options}
                className="basic-multi-select"
                classNamePrefix="select"
                placeholder={t('haku.etsi')}
                onChange={(item) => {
                  if (item) {
                    onItemChange(item);
                  }
                }}
                isSearchable={expanded}
                onFocus={onFocus}
                onMenuClose={onHide}
                onMenuOpen={onFocus}
                blurInputOnSelect
                onBlur={onHide}
                theme={(theme) => ({
                  ...theme,
                  colors: {
                    ...theme.colors,
                    primary25: colors.grey700,
                    primary: colors.brandGreen,
                  },
                })}
              />
            </Grid>
          )}
          <Grid>
            <List style={{ width: '100%' }}>
              {rajainItems
                .filter((v) =>
                  match(v)
                    .with(
                      { checked: P.boolean, hidden: P.optional(P.not(true)) },
                      () => true
                    )
                    .otherwise(() => false)
                )
                .map((value, i) => {
                  if (expandValues && hideRest && i >= HIDE_NOT_EXPANDED_AMOUNT) {
                    return null;
                  }

                  return alakoodit(value).length > 0 ? (
                    <FilterCheckboxGroup
                      key={value.id}
                      defaultExpandAlakoodit={defaultExpandAlakoodit}
                      value={value}
                      onChange={onItemChange}
                      isCountVisible={isCountVisible}
                    />
                  ) : (
                    <FilterCheckbox
                      key={value.id}
                      value={value}
                      onChange={onItemChange}
                      isCountVisible={isCountVisible}
                    />
                  );
                })}
            </List>
          </Grid>
          {expandValues && rajainItems.length > HIDE_NOT_EXPANDED_AMOUNT && (
            <Button
              disableRipple
              color="secondary"
              size="small"
              sx={{
                fontSize: 14,
                '&:focus-visible': {
                  boxShadow: `inset 0 0 0 2px ${colors.green700}`,
                },
              }}
              endIcon={<MaterialIcon icon={hideRest ? 'expand_more' : 'expand_less'} />}
              fullWidth
              onClick={() => setHideRest(!hideRest)}>
              {hideRest ? t('haku.näytä_lisää') : t('haku.näytä_vähemmän')}
            </Button>
          )}
        </Grid>
      </SuodatinAccordionDetails>
    </SuodatinAccordion>
  );
};
