import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { Ajankohtaista } from '#/src/pages/kielitutkinnot/Ajankohtaista';
import { KielitutkinnotNostoOsio } from '#/src/pages/kielitutkinnot/KielitutkinnotNostoOsio';
import { UseinKysytytKysymykset } from '#/src/pages/kielitutkinnot/UseinKysytytKysymykset';
import { useKielitutkinnotData } from '#/src/pages/kielitutkinnot/useKielitutkinnotData';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { KielitutkinnotKuvaus } from './KielitutkinnotKuvaus';
import { Hero } from '../common/Hero';

export const KielitutkinnotPage = () => {
  const {
    isLoading,
    heroKuvaDesktop,
    ykiTestiinOsallistuminen,
    ykiLisatietoa,
    useinKysytytKysymykset,
    ajankohtaista,
  } = useKielitutkinnotData();

  return (
    <Box sx={{ width: '100%', minHeight: 0 }}>
      {isLoading ? (
        <LoadingCircle />
      ) : (
        <>
          <Hero kuvaDesktop={heroKuvaDesktop} translationKey="kielitutkinnot">
            <KielitutkinnotKuvaus />
          </Hero>
          <Box sx={{ position: 'relative', marginTop: 4 }}>
            <WithSideMargins>
              <KielitutkinnotNostoOsio osio={ykiTestiinOsallistuminen} />
              <KielitutkinnotNostoOsio osio={ykiLisatietoa} />
              <UseinKysytytKysymykset
                otsikko={useinKysytytKysymykset.otsikko}
                kysymykset={useinKysytytKysymykset.kysymykset}
              />
              <Ajankohtaista osio={ajankohtaista} />
              {/* TODO: Kielitutkintojen laskeutumissivun muu sisältö */}
            </WithSideMargins>
          </Box>
        </>
      )}
    </Box>
  );
};
