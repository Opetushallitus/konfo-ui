import { Box, useTheme } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';
import { useTranslation } from 'react-i18next';

import { WithSideMargins } from '#/src/components/WithSideMargins';
import { styled } from '#/src/theme';
import { HorizontalLine } from './HorizontalLine';

const HERO_MAX_WIDTH = 1440;

// Kuva on wrapperin taustakuvana ja teksti sen päällä tavallisessa sivuvirrassa,
// joten wrapperin korkeus kasvaa tekstin mukana.
// Taustakuva valitaan CSS-mediaehdolla, joten selain lataa vain näytön kokoon sopivan kuvan.
export const HeroWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'kuvaDesktop' && prop !== 'kuvaMobiili',
})<{ kuvaDesktop?: string; kuvaMobiili?: string }>(
  ({ theme, kuvaDesktop, kuvaMobiili }) => ({
    maxWidth: `${HERO_MAX_WIDTH}px`,
    marginLeft: 'auto',
    marginRight: 'auto',
    backgroundImage: kuvaDesktop ? `url("${kuvaDesktop}")` : undefined,
    [theme.breakpoints.down('sm')]: {
      backgroundImage: kuvaMobiili ? `url("${kuvaMobiili}")` : undefined,
    },
    backgroundSize: '100% auto',
    backgroundPosition: 'top',
    backgroundRepeat: 'no-repeat',
    '& .hero-content': {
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
  })
);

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
  const desktop = kuvaDesktop ?? kuvaMobiili;
  const mobiili = kuvaMobiili ?? kuvaDesktop;
  const sm = theme.breakpoints.values.sm;

  return (
    <HeroWrapper kuvaDesktop={desktop} kuvaMobiili={mobiili}>
      {/* Sivun suurin kuva: ladataan ensimmäisenä, vaikka se on CSS-taustakuva. React siirtää
          <link>-elementit <head>:iin. Mediaehdot ovat toisensa poissulkevat, joten vain näytölle
          sopiva kuva esiladataan (myös silloin, kun molemmissa on sama kuva). */}
      {desktop && mobiili && (
        <>
          <link
            rel="preload"
            as="image"
            href={desktop}
            media={`(min-width: ${sm}px)`}
            fetchPriority="high"
          />
          <link
            rel="preload"
            as="image"
            href={mobiili}
            media={`(max-width: ${sm - 0.05}px)`}
            fetchPriority="high"
          />
        </>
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
