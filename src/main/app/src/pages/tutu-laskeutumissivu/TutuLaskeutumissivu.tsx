import { Box } from '@mui/material';
import { LoadingCircle } from '#/src/components/common/LoadingCircle';

import { WithSideMargins } from '#/src/components/WithSideMargins';
import { TutuPalveluopasLinkBox } from './TutuPalveluopasLinkBox';
import { useTutuLaskeutumissivuData } from './useTutuLaskeutumissivuData';
import { Yhteystiedot } from '../common/Yhteystiedot';
import { useMediaQuery } from '@mui/system';
import { theme } from '#/src/theme';
import { Hero } from '../common/Hero';
import { BasicNostoSection } from '../common/BasicNostoSection';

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
          <Box sx={{ position: 'relative', marginTop: 4 }}>
            <WithSideMargins>
              <TutuPalveluopasLinkBox osio={tutuPalveluopas} />
              <BasicNostoSection osio={paatoksenHakeminen} />
              <BasicNostoSection osio={tutuUKK} />
              <BasicNostoSection
                osio={videot}
                maxNumOfColumns={3}
                withArrowIcon={false}
                headingSize="small"
              />
              <Yhteystiedot yhteystiedot={yhteystiedot} />
            </WithSideMargins>
          </Box>
        </>
      )}
    </Box>
  );
};
