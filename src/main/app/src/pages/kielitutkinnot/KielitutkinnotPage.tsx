import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { Ajankohtaista } from '#/src/pages/kielitutkinnot/Ajankohtaista';
import { UseinKysytytKysymyksetWithHeading } from '#/src/common/UseinKysytytKysymykset';
import { useKielitutkinnotData } from '#/src/pages/kielitutkinnot/useKielitutkinnotData';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { KielitutkinnotKuvaus } from './KielitutkinnotKuvaus';
import { Hero } from '../common/Hero';
import { BasicNostoSection } from '../common/BasicNostoSection';
import { Yhteystiedot } from '../common/Yhteystiedot';

export const KielitutkinnotPage = () => {
  const {
    isLoading,
    heroKuvaDesktop,
    ykiTestiinOsallistuminen,
    ykiLisatietoa,
    useinKysytytKysymykset,
    ajankohtaista,
    yhteystiedot,
    julkaisut,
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
              <BasicNostoSection osio={ykiTestiinOsallistuminen} />
              <BasicNostoSection osio={ykiLisatietoa} />
              <UseinKysytytKysymyksetWithHeading
                otsikko={useinKysytytKysymykset.otsikko}
                kysymykset={useinKysytytKysymykset.kysymykset}
              />
              <Ajankohtaista osio={ajankohtaista} />
              <BasicNostoSection
                osio={julkaisut}
                maxNumOfColumns={3}
                withArrowIcon={false}
                bodyFontSize="medium"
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
