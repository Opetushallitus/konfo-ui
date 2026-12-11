import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { LoadingCircle } from '#/src/components/common/LoadingCircle';

import { TutuPalveluopasLinkBox } from './TutuPalveluopasLinkBox';
import { useTutuLaskeutumissivuData } from './useTutuLaskeutumissivuData';
import { Yhteystiedot } from '../common/Yhteystiedot';
import { HeroIntro } from '../common/HeroIntro';
import { HeroWrapper } from '../common/HeroWrapper';
import { BasicNostoSection } from '../common/BasicNostoSection';

export const TutuLaskeutumissivu = () => {
  const { t } = useTranslation();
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

  return (
    <Box sx={{ width: '100%', minHeight: 0 }}>
      {isLoading ? (
        <LoadingCircle />
      ) : (
        <HeroWrapper kuvaDesktop={heroKuvaDesktop} kuvaMobiili={heroKuvaMobiili}>
          <HeroIntro
            otsikko={t('tutu-laskeutumissivu.otsikko')}
            ingressi={t('tutu-laskeutumissivu.ingressi')}
          />
          <Box sx={{ marginTop: 4 }}>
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
          </Box>
        </HeroWrapper>
      )}
    </Box>
  );
};
