import { Box, useTheme } from '@mui/material';

import { WithSideMargins } from '#/src/components/WithSideMargins';
import { styled } from '#/src/theme';

const HERO_MAX_WIDTH = 1440;

// Kuva ja sisältö ovat päällekkäin samassa grid-solussa, joten heron korkeus on kuvan ja sisällön
// korkeuksista suurempi: vähintään kuvan korkuinen, ja pidemmän sisällön mukana kasvava.
const HeroRoot = styled(Box)(({ theme }) => ({
  maxWidth: `${HERO_MAX_WIDTH}px`,
  marginLeft: 'auto',
  marginRight: 'auto',
  display: 'grid',
  // Ilman eksplisiittistä saraketta grid-sarake levenee sisällön min-content-leveyteen
  // (esim. kuvallinen nosto), jolloin sisältö leikkautuu kapeilla näytöillä oikeasta reunasta
  gridTemplateColumns: 'minmax(0, 1fr)',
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
    // Sisältö piirretään kuvan päälle
    position: 'relative',
    // Yläreunan etäisyys skaalautuu näkymän leveyden mukana, kuten kuvakin (max HERO_MAX_WIDTH)
    paddingTop: `min(5vw, ${HERO_MAX_WIDTH * 0.06}px)`,
  },
  // Kuvaus rajataan kuten otsikko ja ingressi (HeroIntro), jotta teksti ei peitä koko kuvaa
  '& .hero-kuvaus': {
    maxWidth: '75%',
    [theme.breakpoints.down('md')]: {
      maxWidth: '100%',
    },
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

// Laskeutumissivujen hero: kuva, jonka päälle sisältö (esim. HeroIntro ja sivun sisältö)
// sijoitetaan sivumarginaalien sisään.
export const HeroWrapper = ({
  children,
  kuvaDesktop,
  kuvaMobiili,
}: {
  children?: React.ReactNode;
  kuvaDesktop?: string;
  kuvaMobiili?: string;
}) => {
  const theme = useTheme();
  // Puuttuva kuva korvataan toisella, jottei hero jää kummallakaan näytöllä ilman kuvaa
  const mobiili = kuvaMobiili ?? kuvaDesktop;

  return (
    <HeroRoot>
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
        {/* Sivumarginaalit ja leveys (contentMaxWidth) samoin kuin footerissa. Lapsielementit
            eivät tarvitse omaa WithSideMarginsia. */}
        <WithSideMargins>{children}</WithSideMargins>
      </Box>
    </HeroRoot>
  );
};
