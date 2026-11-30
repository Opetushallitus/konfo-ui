import { Paper, Typography, Box, SvgIconProps } from '@mui/material';
import { trim, isEmpty } from 'lodash-es';
import { useTranslation } from 'react-i18next';

import { colors, educationTypeColorCode } from '#/src/colors';
import { AdditionalInfoWithIcon } from '#/src/components/common/AdditionalInfoWithIcon';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { SmartLink } from '#/src/components/common/SmartLink';
import { KOULUTUS_TYYPPI } from '#/src/constants';
import { styled } from '#/src/theme';
import { sanitizedHTMLParser } from '#/src/tools/utils';

import { useTruncatedKuvaus } from '../../hooks/useTruncatedKuvaus';

const PREFIX = 'EntiteettiKortti';

const classes = {
  paperRoot: `${PREFIX}-paperRoot`,
  header: `${PREFIX}-header`,
  preHeader: `${PREFIX}-preHeader`,
  kuvaus: `${PREFIX}-kuvaus`,
  erityisopetusHeader: `${PREFIX}-erityisopetusHeader`,
  iconTexts: `${PREFIX}-iconTexts`,
  icon: `${PREFIX}-icon`,
  logo: `${PREFIX}-logo`,
  topTeemakuva: `${PREFIX}-topTeemakuva`,
  bottomTeemakuva: `${PREFIX}-bottomTeemakuva`,
  heading: `${PREFIX}-heading`,
};

const CONTAINER_NAME = 'entiteettikortti';

const StyledSmartLink = styled(SmartLink, {
  shouldForwardProp: (prop: string) => prop !== 'wrapIconTexts',
})<StyledSmartLinkProps>(({ theme, wrapIconTexts }) => {
  // Kortin asettelu riippuu kortin omasta leveydestä, ei näkymän leveydestä
  // (esim. hakutulossarake suodatinpalkin vieressä tai upotettu sisältösivulle)
  const isSmall = theme.containerQueries(CONTAINER_NAME).down('sm');
  return {
    display: 'flex',
    width: '100%',
    textDecoration: 'none',
    containerType: 'inline-size',
    containerName: CONTAINER_NAME,

    '&:focus-visible': {
      outline: 'none',
    },

    '&:focus-visible .EntiteettiKortti-paperRoot': {
      boxShadow: `
      0 0 8px rgba(0,0,0,0.2),
      0 0 0 3px white,
      0 0 0 6px ${colors.green700}
    `,
    },

    [`& .${classes.paperRoot}`]: {
      width: '100%',
      marginBottom: theme.spacing(1.5),
      boxShadow: '0 0 8px 0 rgba(0,0,0,0.2)',
      padding: theme.spacing(3),
      transition: 'box-shadow 120ms ease',
      [isSmall]: {
        padding: theme.spacing(2),
      },
    },
    [`& .${classes.header}`]: {
      marginBottom: theme.spacing(3),
      [isSmall]: {
        marginBottom: theme.spacing(2),
      },
      fontWeight: 'bold',
      whiteSpace: 'pre-wrap',
    },

    [`& .${classes.preHeader}`]: {
      color: colors.grey700,
      fontWeight: 600,
    },

    // Joillain kuvauksilla on otsikko - estetään turha margin
    [`& .${classes.kuvaus}`]: {
      display: 'inline',
      '& *': {
        marginTop: 0,
      },
      [theme.breakpoints.down('xl')]: {
        maxWidth: 600,
      },
      [theme.breakpoints.up('xl')]: {
        maxWidth: 800,
      },
    },

    [`& .${classes.erityisopetusHeader}`]: {
      color: colors.brandGreen,
      fontWeight: 600,
      paddingBottom: '8px',
    },

    [`& .${classes.iconTexts}`]: {
      display: 'flex',
      marginTop: theme.spacing(3),
      flexDirection: 'row',
      flexWrap: wrapIconTexts ? 'wrap' : 'nowrap',
      [isSmall]: {
        marginTop: theme.spacing(2),
        flexDirection: 'column',
      },
    },

    [`& .${classes.icon}`]: {
      verticalAlign: 'text-bottom',
      marginRight: '10px',
    },

    [`& .${classes.logo}`]: {
      display: 'inline-block',
      position: 'relative',
      float: 'right',
    },

    [`& .${classes.topTeemakuva}`]: {
      display: 'inline-block',
      position: 'relative',
      float: 'right',
      maxWidth: '50%',
      [isSmall]: {
        display: 'none',
      },
    },

    [`& .${classes.bottomTeemakuva}`]: {
      display: 'none',
      [isSmall]: {
        display: 'block',
        position: 'relative',
        clear: 'both',
        float: 'left',
      },
    },

    [`& .${classes.heading}`]: {
      display: 'inline-flex',
    },
  };
});

// TODO: Jostain syystä TS:n labeled tuples ei toiminut, e.g. IconComponent: (...props: any) => JSX.Element
type IconText = [
  React.JSX.Element | string | number,
  ((props: SvgIconProps) => React.JSX.Element) | undefined,
];

type StyledSmartLinkProps = {
  wrapIconTexts?: boolean;
};

type Props = {
  koulutustyyppi?: string;
  to: string;
  preHeader?: string;
  header: string;
  erityisopetusHeader?: boolean;
  kuvaus?: string;
  iconTexts: Array<IconText | undefined>;
  logoElement?: React.ReactNode;
  teemakuvaElement?: React.ReactNode;
  wrapIconTexts?: boolean;
  jarjestaaUrheilijanAmmKoulutusta?: boolean;
  opintojenLaajuus?: string;
};

const IconTextBox = ({ iconTexts }: { iconTexts: Array<IconText | undefined> }) => (
  <Box className={classes.iconTexts}>
    {iconTexts.filter(Boolean).map((iconText, i) => {
      const [content, IconComponent] = iconText as IconText;
      return (
        content && (
          <Box
            key={`header-icon-text-${i}`}
            flexBasis="33.33%"
            flexShrink={1}
            marginBottom={1}>
            <Typography
              style={{
                display: 'flex',
                marginRight: '8px',
              }}>
              {IconComponent && <IconComponent style={{ marginRight: '8px' }} />}
              {content}
            </Typography>
          </Box>
        )
      );
    })}
  </Box>
);

export const EntiteettiKortti = ({
  koulutustyyppi = 'amm', // Käytetään vihreää entiteeteille joilla ei ole tyyppiä (e.g. oppilaitos)
  preHeader,
  header,
  erityisopetusHeader,
  kuvaus: kuvausProp,
  iconTexts,
  to,
  logoElement,
  teemakuvaElement,
  wrapIconTexts = false,
  jarjestaaUrheilijanAmmKoulutusta = false,
  opintojenLaajuus,
}: Props) => {
  const { t } = useTranslation();

  const kuvaus = useTruncatedKuvaus(kuvausProp);

  let erityisopetusHeaderText = '';
  if (erityisopetusHeader && koulutustyyppi === KOULUTUS_TYYPPI.AMM) {
    erityisopetusHeaderText = t('haku.ammatillinen-perustutkinto-erityisopetuksena');
  } else if (erityisopetusHeader && koulutustyyppi === KOULUTUS_TYYPPI.TUVA) {
    erityisopetusHeaderText = t('haku.toteutus-jarjestetaan-erityisopetuksena');
  }

  return (
    <StyledSmartLink href={to} wrapIconTexts={wrapIconTexts}>
      <Paper
        data-testid={header}
        classes={{ root: classes.paperRoot }}
        style={{
          borderTop: `5px solid ${educationTypeColorCode[koulutustyyppi]}`,
        }}>
        <Box display="inline-block" width="100%">
          {logoElement && (
            <Box paddingLeft={2} paddingBottom={2} className={classes.logo}>
              {logoElement}
            </Box>
          )}
          {teemakuvaElement && (
            <Box paddingLeft={2} paddingBottom={2} className={classes.topTeemakuva}>
              {teemakuvaElement}
            </Box>
          )}
          <Box display="inline">
            {preHeader && (
              <Typography className={classes.preHeader} variant="body1" gutterBottom>
                {preHeader}
              </Typography>
            )}
            <Typography variant="h4" component="h3" className={classes.header}>
              {trim(
                isEmpty(opintojenLaajuus) ? header : `${header}, ${opintojenLaajuus}`
              )}
            </Typography>
          </Box>

          {erityisopetusHeaderText && (
            <AdditionalInfoWithIcon
              translationKey={erityisopetusHeaderText}
              icon={<MaterialIcon icon="directions" variant="outlined" />}
            />
          )}

          {jarjestaaUrheilijanAmmKoulutusta && (
            <AdditionalInfoWithIcon
              translationKey="haku.urheilijan-amm-koulutus"
              icon={<MaterialIcon icon="sports_soccer" />}
            />
          )}

          {kuvaus && (
            <Typography component="div" className={classes.kuvaus} variant="body1">
              {sanitizedHTMLParser(kuvaus)}
            </Typography>
          )}
          <IconTextBox iconTexts={iconTexts} />
          {teemakuvaElement && (
            <Box paddingTop={2} className={classes.bottomTeemakuva}>
              {teemakuvaElement}
            </Box>
          )}
        </Box>
      </Paper>
    </StyledSmartLink>
  );
};

export const EntiteettiKorttiTiivistetty = ({
  header,
  iconTexts,
  to,
  wrapIconTexts = false,
}: Props) => {
  return (
    <StyledSmartLink href={to} wrapIconTexts={wrapIconTexts}>
      <Paper
        data-testid={header}
        classes={{ root: classes.paperRoot }}
        style={{
          borderTop: `5px solid ${colors.brandGreen}`,
        }}>
        <Box display="inline">
          <Typography variant="h4" className={classes.header}>
            {header}
          </Typography>
        </Box>
        <IconTextBox iconTexts={iconTexts} />
      </Paper>
    </StyledSmartLink>
  );
};
