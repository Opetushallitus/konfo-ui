import { Box } from '@mui/material';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { useKielitutkinnotData } from '#/src/pages/kielitutkinnot/useKielitutkinnotData';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { KielitutkinnotKuvaus } from './KielitutkinnotKuvaus';
import { Hero } from '../common/Hero';
import { ArticleNostoSection } from '../common/ArticleNostoSection';
import { BasicNostoSection } from '../common/BasicNostoSection';
import { Yhteystiedot } from '../common/Yhteystiedot';
import { LandingpageSection } from '../common/LandingpageSection';
import { UseinKysytytKysymykset } from '#/src/components/UseinKysytytKysymykset';
import type { UseinKysyttyKysymys } from '#/src/components/UseinKysytytKysymykset';

const UseinKysytytKysymyksetSection = ({
  otsikko,
  kysymykset,
}: {
  otsikko?: string;
  kysymykset: Array<UseinKysyttyKysymys>;
}) => {
  // Osiota ei näytetä, jos siinä ei ole kysymyksiä.
  return kysymykset.length > 0 ? (
    <LandingpageSection otsikko={otsikko}>
      <UseinKysytytKysymykset kysymykset={kysymykset} />
    </LandingpageSection>
  ) : null;
};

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
              <UseinKysytytKysymyksetSection
                otsikko={useinKysytytKysymykset.otsikko}
                kysymykset={useinKysytytKysymykset.kysymykset}
              />
              <ArticleNostoSection osio={ajankohtaista} />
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
