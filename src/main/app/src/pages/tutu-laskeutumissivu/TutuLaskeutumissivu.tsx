import { Box } from '@mui/material';
import { LoadingCircle } from '#/src/components/common/LoadingCircle';

import { WithSideMargins } from '#/src/components/WithSideMargins';
import { TutuPalveluopasLinkBox } from './TutuPalveluopasLinkBox';
import { useTutuLaskeutumissivuData } from './useTutuLaskeutumissivuData';
import { Yhteystiedot } from './Yhteystiedot';
import { VideotOsio } from './VideotOsio';
import { KielitutkinnotNostoOsio } from '../kielitutkinnot/KielitutkinnotNostoOsio';
import { useMediaQuery } from '@mui/system';
import { theme } from '#/src/theme';
import { Hero } from '../common/Hero';

export const TutuLaskeutumissivu = () => {
  const {
    isLoading,
    heroKuvaDesktop,
    heroKuvaMobiili,
    tutuPalveluopas,
    paatoksenHakeminen,
    tutuUKK,
    videot,
    yhteystiedot,
  } = useTutuLaskeutumissivuData();

  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const backgroundImage = isSmallScreen ? heroKuvaMobiili : heroKuvaDesktop;

  return (
    <Box sx={{ width: '100%', minHeight: 0 }}>
      {isLoading ? (
        <LoadingCircle />
      ) : (
        <>
          <Hero kuvaDesktop={backgroundImage} translationKey="tutu-laskeutumissivu" />
          <WithSideMargins>
            <TutuPalveluopasLinkBox osio={tutuPalveluopas} />
            <KielitutkinnotNostoOsio osio={paatoksenHakeminen} />
            <KielitutkinnotNostoOsio osio={tutuUKK} />
            <VideotOsio osio={videot} />
            <Yhteystiedot yhteystiedot={yhteystiedot} />
          </WithSideMargins>
        </>
      )}
    </Box>
  );
};
