import { useState } from 'react';

import { useTheme, useMediaQuery } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { colors } from '#/src/colors';
import { styled } from '#/src/theme';

import { MurupolkuDrawer } from './MurupolkuDrawer';
import {
  BREADCRUMB_ARROW_SIZE,
  BREADCRUMB_ICON_SPACING,
  BREADCRUMB_LINK_PADDING_X,
  MurupolkuFragment,
} from './MurupolkuFragment';
import type { MurupolkuItem, MurupolkuProps } from './types';

const useCollapsingPath = (path: ReadonlyArray<MurupolkuItem>): Array<MurupolkuItem> => {
  const theme = useTheme();
  const isNarrow = useMediaQuery(theme.breakpoints.down('sm'));

  if (isNarrow && path.length > 2) {
    return [path[0], { name: '...', isCollapsedPart: true }, path[path.length - 1]];
  } else {
    return [...path];
  }
};

const BreadcrumbList = styled('ol')({
  display: 'flex',
  paddingTop: 0,
  paddingLeft: 0,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-start',
  listStyle: 'none',
});

// Nimet, joita lyhyempiä ei kannata katkaista (merkkeinä)
const SHRINKABLE_NAME_MIN_LENGTH = 15;

type BreadcrumbListItemProps = {
  isFixed: boolean;
  isLast: boolean;
  isShrinkable: boolean;
};

// Osan minimileveys: nuoli välistyksineen, linkin sisennykset, oikean reunan väli
// sekä näkyviin jäävä tekstin alku ja ellipsi (textMinWidth).
const getMinWidth = (textMinWidth: string) =>
  `calc(${BREADCRUMB_ARROW_SIZE} + 2 * ${BREADCRUMB_ICON_SPACING} + 2 * ${BREADCRUMB_LINK_PADDING_X} + ${textMinWidth})`;

// Kun murupolku ei mahdu riville, osat lyhenevät porrastetusti (flex-shrink-painotus):
// 1. välissä olevat pitkät osat minimileveyteensä asti,
// 2. sitten välissä olevat lyhyet osat,
// 3. ja vasta lopuksi viimeinen osa.
// Etusivu-osa ja kavennetun näkymän "..."-painike eivät lyhene.
// Li on flex-rivi, jossa nuoli ei kutistu ja vain teksti katkeaa ellipsiksella.
const BreadcrumbListItem = styled('li', {
  shouldForwardProp: (propName) =>
    !['isFixed', 'isLast', 'isShrinkable'].includes(propName as string),
})<BreadcrumbListItemProps>(({ isFixed, isLast, isShrinkable }) => {
  const getFlexStyles = () => {
    if (isFixed) {
      return { flex: '0 0 auto' };
    }
    if (isLast) {
      return { flex: '0 1 auto', minWidth: getMinWidth('3em') };
    }
    if (isShrinkable) {
      return { flex: '0 10000 auto', minWidth: getMinWidth('3em') };
    }
    return { flex: '0 100 auto', minWidth: getMinWidth('1.5em') };
  };

  return {
    display: 'flex',
    minWidth: 0,
    whiteSpace: 'nowrap',
    // Väli seuraavaan nuoleen
    paddingRight: BREADCRUMB_ICON_SPACING,
    '& > span': {
      display: 'flex',
      alignItems: 'baseline',
      minWidth: 0,
    },
    ...getFlexStyles(),
  };
});

const StyledNav = styled('nav')({
  '.MuiLink-root.Mui-focusVisible': {
    backgroundColor: 'transparent',
    boxShadow: `inset 0 0 0 2px ${colors.grey900}`,
  },
});

export const Murupolku = ({ path }: MurupolkuProps) => {
  const { t } = useTranslation();

  const homePart: MurupolkuItem = { name: t('etusivu'), link: '/', isHome: true };
  const pathWithHome = [homePart, ...path];

  const collapsingPath = useCollapsingPath(pathWithHome);

  const [drawerState, setDrawerState] = useState(false);

  return (
    <StyledNav aria-label={t('murupolku')}>
      <BreadcrumbList>
        {collapsingPath.map(({ name, link, isCollapsedPart, isHome }, index) => {
          return (
            <BreadcrumbListItem
              key={`${name} ${link ?? ''}`}
              isFixed={index === 0 || Boolean(isCollapsedPart)}
              isLast={collapsingPath.length - 1 === index}
              isShrinkable={name.trim().length >= SHRINKABLE_NAME_MIN_LENGTH}>
              <MurupolkuFragment
                name={name}
                link={link}
                isLast={collapsingPath.length - 1 === index}
                openDrawer={() => setDrawerState(true)}
                isCollapsedPart={isCollapsedPart}
                isHome={isHome}
              />
            </BreadcrumbListItem>
          );
        })}
      </BreadcrumbList>
      <MurupolkuDrawer
        path={pathWithHome}
        isOpen={drawerState}
        onClose={() => setDrawerState(false)}
      />
    </StyledNav>
  );
};
