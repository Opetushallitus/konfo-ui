import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { useKielitutkinnotData } from '#/src/pages/kielitutkinnot/useKielitutkinnotData';
import { KielitutkinnotKuvaus } from './KielitutkinnotKuvaus';
import { HeroIntro } from '../common/HeroIntro';
import { HeroWrapper } from '../common/HeroWrapper';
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
  const { t } = useTranslation();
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
        <HeroWrapper kuvaDesktop={heroKuvaDesktop}>
          <HeroIntro
            otsikko={t('kielitutkinnot.otsikko')}
            ingressi={t('kielitutkinnot.ingressi')}
          />
          <KielitutkinnotKuvaus />
          <Box sx={{ marginTop: 4 }}>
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
          </Box>
        </HeroWrapper>
      )}
    </Box>
  );
};
