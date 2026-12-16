import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { LoadingCircle } from '#/src/components/common/LoadingCircle';
import { ArticleNostoSection } from '#/src/pages/common/ArticleNostoSection';
import { ColoredNostoSection } from '#/src/pages/common/ColoredNostoSection';
import { LandingpageSearch } from '#/src/pages/common/LandingpageSearch';

import { OhjeetJaTuki } from './OhjeetJaTuki';
import { Oikopolut } from './Oikopolut';
import { useKoulutukseenHakeutuminenData } from './useKoulutukseenHakeutuminenData';
import { HeroIntro } from '../common/HeroIntro';
import { HeroWrapper } from '../common/HeroWrapper';

// Koulutukseen hakeutumisen laskeutumissivu (Konfon etusivu)
export const KoulutukseenHakeutuminenPage = () => {
  const { t } = useTranslation();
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
        <HeroWrapper kuvaDesktop={heroKuvaDesktop} kuvaMobiili={heroKuvaMobiili}>
          <HeroIntro otsikko={t('koulutukseen-hakeutuminen.otsikko')} />
          <Box sx={{ marginY: { xs: 4, md: 8 } }}>
            <LandingpageSearch />
            <ColoredNostoSection osio={ylatasonNostot} firstFullWidth={false} />
            <Oikopolut otsikko={oikopolut.otsikko} sisallot={oikopolut.sisallot} />
            <ArticleNostoSection osio={ajankohtaista} expandable={true} />
            <OhjeetJaTuki osio={ohjeetJaTuki} />
          </Box>
        </HeroWrapper>
      )}
    </Box>
  );
};
