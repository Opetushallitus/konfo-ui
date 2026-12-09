import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { Ajankohtaista } from '#/src/pages/kielitutkinnot/Ajankohtaista';
import { LandingpageSearch } from '#/src/pages/common/LandingpageSearch';
import { Koulutustieto } from '#/src/pages/opintopolku-etusivu/Koulutustieto';

import { OhjeetJaTuki } from './OhjeetJaTuki';
import { Oikopolut } from './Oikopolut';
import { useKoulutukseenHakeutuminenData } from './useKoulutukseenHakeutuminenData';
import { Hero } from '../common/Hero';

// Koulutukseen hakeutumisen laskeutumissivu (Konfon etusivu)
export const KoulutukseenHakeutuminenPage = () => {
  const {
    isLoading,
    heroKuvaDesktop,
    heroKuvaMobiili,
    ylatasonNostot,
    oikopolut,
    ajankohtaista,
    ohjeetJaTuki,
  } = useKoulutukseenHakeutuminenData();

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
            <LandingpageSearch />
            <Koulutustieto osio={ylatasonNostot} firstFullWidth={false} />
            <Oikopolut otsikko={oikopolut.otsikko} sisallot={oikopolut.sisallot} />
            <Ajankohtaista osio={ajankohtaista} expandable={true} />
            <OhjeetJaTuki osio={ohjeetJaTuki} />
          </WithSideMargins>
        </>
      )}
    </Box>
  );
};
