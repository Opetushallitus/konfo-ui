import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { ColoredNostoSection } from '#/src/pages/common/ColoredNostoSection';
import { LandingpageSearch } from '#/src/pages/common/LandingpageSearch';
import { EtusivuHeroImageContent } from '#/src/pages/opintopolku-etusivu/EtusivuHeroImageContent';
import { KirjautuneenPalvelut } from '#/src/pages/opintopolku-etusivu/KirjautuneenPalvelut';
import { MuutPalvelut } from '#/src/pages/opintopolku-etusivu/MuutPalvelut';
import { useOpintopolkuEtusivuData } from '#/src/pages/opintopolku-etusivu/useOpintopolkuEtusivuData';
import { WithSideMargins } from '#/src/components/WithSideMargins';

export const OpintopolkuEtusivu = () => {
  const {
    isLoading,
    heroKuvaDesktop,
    heroKuvaMobiili,
    koulutustieto,
    kirjautuneenPalvelut,
    muutPalvelut,
  } = useOpintopolkuEtusivuData();

  return (
    <>
      {isLoading ? (
        <LoadingCircle />
      ) : (
        <>
          <EtusivuHeroImageContent
            kuvaDesktop={heroKuvaDesktop}
            kuvaMobiili={heroKuvaMobiili}
          />
          {/* Sivun sisältö: sivumarginaalit samoin kuin footerissa ja palveluissa.
          position: relative on välttämätön: isolla näytöllä sisältö nousee hero-kuvan alaosan
          päälle, ja koska hero on sijoitettu (relative), se piirrettäisiin muuten sisällön päälle. */}
          <Box sx={{ position: 'relative', marginTop: 4, backgroundColor: 'white' }}>
            <WithSideMargins>
              <LandingpageSearch />
              <ColoredNostoSection osio={koulutustieto} firstFullWidth={true} />
              <KirjautuneenPalvelut osio={kirjautuneenPalvelut} />
              <MuutPalvelut osio={muutPalvelut} />
            </WithSideMargins>
          </Box>
        </>
      )}
    </>
  );
};
