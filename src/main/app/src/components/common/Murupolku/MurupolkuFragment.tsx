import { Button, Link } from '@mui/material';
import { isString } from 'lodash-es';

import { colors } from '#/src/colors';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { styled, theme } from '#/src/theme';

import type { MurupolkuFragmentProps } from './types';

const PREFIX = 'MurupolkuFragment';

export const BREADCRUMB_ICON_SPACING = '14px';
export const BREADCRUMB_ARROW_SIZE = '12px';
export const BREADCRUMB_LINK_PADDING_X = '4px';

// Katkaisu ellipsiksella, kun teksti on flex-itemina (murupolkupalkissa).
// Inline-elementteihin (esim. sivuvalikossa) nämä eivät vaikuta.
const truncateStyles = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  minWidth: 0,
} as const;

export const classes = {
  home: `${PREFIX}-home`,
  arrow: `${PREFIX}-arrow`,
  link: `${PREFIX}Link`,
  text: `${PREFIX}Text`,
  collapsedPart: `${PREFIX}-collapsedPart`,
};

type RootProps = {
  isLast: boolean;
  isHome?: boolean;
};

const Root = styled('span', {
  shouldForwardProp: (propName) => !['isLast', 'isHome'].includes(propName as string),
})<RootProps>(({ isLast, isHome }) => ({
  [`& .${classes.home}`]: {
    display: 'inline',
    marginRight: BREADCRUMB_ICON_SPACING,
    verticalAlign: 'text-bottom',
    fontSize: '22px',
  },

  [`& .${classes.arrow}`]: {
    display: 'inline',
    flexShrink: 0,
    marginRight: BREADCRUMB_ICON_SPACING,
    color: colors.grey600,
    fontSize: BREADCRUMB_ARROW_SIZE,
  },

  [`& .${classes.link}`]: {
    ...theme.typography.body1,
    ...truncateStyles,
    display: isHome ? 'inline-flex' : 'inline',
    alignItems: 'center',
    padding: `1px ${BREADCRUMB_LINK_PADDING_X}`,
    cursor: 'pointer',
    color: colors.brandGreen,
    textDecoration: 'none',
  },

  [`& .${classes.text}`]: {
    ...theme.typography.body1,
    ...truncateStyles,
    display: 'inline',
    textDecoration: 'none',
    ...(isLast && !isHome
      ? {
          color: theme.palette.text.primary,
          fontWeight: 600,
        }
      : {}),
  },

  [`& .${classes.collapsedPart}`]: {
    ...theme.typography.body1,
    cursor: 'pointer',
    border: `1px solid ${colors.grey500}`,
    padding: '2px 12px',
    lineHeight: '24px',
    minWidth: 0,
    '&:hover, &:active': {
      borderColor: colors.brandGreen,
    },
  },
}));

export const MurupolkuFragment = ({
  link,
  name,
  isLast,
  openDrawer,
  closeDrawer = () => {},
  isCollapsedPart,
  isHome,
}: MurupolkuFragmentProps) => {
  const interactiveHref = isString(link) ? link : undefined;
  const isInteractiveLink = Boolean(interactiveHref) && (!isLast || isHome);
  const ariaCurrent = isLast ? 'page' : undefined;

  const normalizedName = name.trim();
  // Koko nimi tooltipiksi, koska CSS voi katkaista sen
  const title = isHome ? undefined : normalizedName;

  const homeIcon = isHome ? (
    <MaterialIcon
      icon="home"
      variant="outlined"
      aria-hidden="true"
      className={classes.home}
    />
  ) : null;

  const renderContent = () => {
    if (isCollapsedPart) {
      return (
        <Button className={classes.collapsedPart} onClick={openDrawer}>
          {normalizedName}
        </Button>
      );
    }

    if (isInteractiveLink) {
      return (
        <Link
          href={interactiveHref}
          className={classes.link}
          title={title}
          onClick={closeDrawer}>
          {homeIcon}
          {normalizedName}
        </Link>
      );
    }

    return (
      <span className={classes.text} aria-current={ariaCurrent} title={title}>
        {homeIcon}
        {normalizedName}
      </span>
    );
  };

  return (
    <Root isLast={isLast} isHome={isHome}>
      {!isHome && (
        <MaterialIcon
          icon="arrow_forward_ios"
          aria-hidden="true"
          className={classes.arrow}
        />
      )}
      {renderContent()}
    </Root>
  );
};
