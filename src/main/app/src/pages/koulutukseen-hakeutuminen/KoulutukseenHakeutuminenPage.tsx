import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { EtusivuHaku } from '#/src/pages/opintopolku-etusivu/EtusivuHaku';
import { Koulutustieto } from '#/src/pages/opintopolku-etusivu/Koulutustieto';

import { useKoulutukseenHakeutuminenData } from './useKoulutukseenHakeutuminenData';
import { Hero } from '../common/Hero';

// Koulutukseen hakeutumisen laskeutumissivu, joka korvaa vanhan Konfon etusivun (KonfoEtusivu)
export const KoulutukseenHakeutuminenPage = () => {
  const { isLoading, heroKuvaDesktop, heroKuvaMobiili, ylatasonNostot } =
    useKoulutukseenHakeutuminenData();

  return (
    <Box sx={{ width: '100%', minHeight: 0 }}>
      {isLoading ? (
        <LoadingCircle />
      ) : (
        <>
          <Hero
            kuvaDesktop={heroKuvaDesktop}
            kuvaMobiili={heroKuvaMobiili}
            translationKey="koulutukseen-hakeutuminen"
          />
          <WithSideMargins>
            <EtusivuHaku />
            <Koulutustieto osio={ylatasonNostot} firstFullWidth={false} />
          </WithSideMargins>
        </>
      )}
    </Box>
  );
};
