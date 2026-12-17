import { useId } from 'react';

import { useTranslation } from 'react-i18next';

import { Hakupalkki } from '#/src/components/haku/Hakupalkki';
import { Heading, HeadingBoundary } from '#/src/components/Heading';

// Laskeutumissivujen hakuosio: otsikko, joka nimeää hakukentän, sekä hakupalkki
// rajaa-painikkeella. Otsikkotaso tulee HeadingBoundarysta kuten LandingpageSectionissa.
export const LandingpageSearch = () => {
  const { t } = useTranslation();
  const otsikkoId = useId();

  return (
    <HeadingBoundary>
      <Heading id={otsikkoId} variant="h2" sx={{ marginBottom: { xs: 3, md: 4 } }}>
        {t('opintopolku-etusivu.hae-otsikko')}
      </Heading>
      <Hakupalkki showRajaa labelledBy={otsikkoId} />
    </HeadingBoundary>
  );
};
