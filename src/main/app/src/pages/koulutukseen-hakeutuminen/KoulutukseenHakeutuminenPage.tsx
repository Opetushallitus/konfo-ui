import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { ArticleNostoSection } from '#/src/pages/common/ArticleNostoSection';
import { ColoredNostoSection } from '#/src/pages/common/ColoredNostoSection';
import { LandingpageSearch } from '#/src/pages/common/LandingpageSearch';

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
            <ColoredNostoSection osio={ylatasonNostot} firstFullWidth={false} />
            <Oikopolut otsikko={oikopolut.otsikko} sisallot={oikopolut.sisallot} />
            <ArticleNostoSection osio={ajankohtaista} expandable={true} />
            <OhjeetJaTuki osio={ohjeetJaTuki} />
          </WithSideMargins>
        </>
      )}
    </Box>
  );
};
