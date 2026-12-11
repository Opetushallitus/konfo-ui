import { Box, useTheme } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';
import { useTranslation } from 'react-i18next';

import { WithSideMargins } from '#/src/components/WithSideMargins';
import { styled } from '#/src/theme';
import { HorizontalLine } from './HorizontalLine';

const HERO_MAX_WIDTH = 1440;

// Kuva ja teksti ovat päällekkäin samassa grid-solussa, joten heron korkeus on kuvan ja tekstin
// korkeuksista suurempi: vähintään kuvan korkuinen, ja pidemmän tekstin mukana kasvava.
export const HeroWrapper = styled(Box)(({ theme }) => ({
  maxWidth: `${HERO_MAX_WIDTH}px`,
  marginLeft: 'auto',
  marginRight: 'auto',
  display: 'grid',
  '& > *': {
    gridArea: '1 / 1',
  },
  '& .hero-image': {
    display: 'block',
    alignSelf: 'start',
    '& img': {
      display: 'block',
      width: '100%',
      height: 'auto',
    },
  },
  '& .hero-content': {
    // Teksti piirretään kuvan päälle
    position: 'relative',
    maxWidth: '75%',
    // Yläreunan etäisyys skaalautuu näkymän leveyden mukana, kuten kuvakin (max HERO_MAX_WIDTH)
    paddingTop: `min(5vw, ${HERO_MAX_WIDTH * 0.06}px)`,
    [theme.breakpoints.down('md')]: {
      maxWidth: '100%',
    },
  },
  '& h1': {
    [theme.breakpoints.down('sm')]: {
      maxWidth: '60%',
    },
  },
  '& .hero-text': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(1),
  },
  '& .hero-kuvaus': {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    '& p, & ul': {
      margin: 0,
    },
    '& ul': {
      paddingLeft: theme.spacing(3),
    },
  },
}));

export const Hero = ({
  translationKey,
  children,
  kuvaDesktop,
  kuvaMobiili,
}: {
  translationKey: string;
  children?: React.ReactNode;
  kuvaDesktop?: string;
  kuvaMobiili?: string;
}) => {
  const theme = useTheme();
  // Puuttuva kuva korvataan toisella, jottei hero jää kummallakaan näytöllä ilman kuvaa
  const mobiili = kuvaMobiili ?? kuvaDesktop;

  return (
    <HeroWrapper>
      {/* Selain valitsee kuvan <source>-elementin mediaehdon perusteella, joten vain näytön
          kokoon sopiva kuva ladataan. Koristekuva: otsikko kertoo sisällön. */}
      {mobiili && (
        <picture className="hero-image">
          {kuvaDesktop && (
            <source
              media={`(min-width: ${theme.breakpoints.values.sm}px)`}
              srcSet={kuvaDesktop}
            />
          )}
          {/* Sivun suurin kuva: ladataan ensimmäisenä */}
          <img src={mobiili} fetchPriority="high" alt="" />
        </picture>
      )}
      <Box className="hero-content">
        {/* Sivumarginaalit samoin kuin footerissa ja sivun sisällössä */}
        <WithSideMargins>
          <HeroContent translationKey={translationKey}>{children}</HeroContent>
        </WithSideMargins>
      </Box>
    </HeroWrapper>
  );
};

export const HeroContent = ({
  translationKey,
  children,
}: {
  translationKey: string;
  children?: React.ReactNode;
}) => {
  const { t, i18n } = useTranslation();
  const ingressiKey = `${translationKey}.ingressi`;
  return (
    <>
      <OphTypography variant="h1">{t(`${translationKey}.otsikko`)}</OphTypography>
      <HorizontalLine />
      {/* Ingressi on valinnainen: näytetään vain, jos sille on käännös */}
      {i18n.exists(ingressiKey) && (
        <OphTypography component="p" sx={{ typography: 'ingress', marginBottom: 2 }}>
          {t(ingressiKey)}
        </OphTypography>
      )}
      {children}
    </>
  );
};
