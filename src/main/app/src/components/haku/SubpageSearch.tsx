import { useId } from 'react';

import { useTranslation } from 'react-i18next';

import { colors } from '#/src/colors';
import { WithSideMargins } from '#/src/components/WithSideMargins';

import { Hakupalkki } from './Hakupalkki';

// Alasivujen (haku-, koulutus-, oppilaitos- ym. sivut) yläosan hakupalkki. Hakukentän nimeää
// label, koska sivun pääotsikko (h1) tulee vasta tämän jälkeen. Laskeutumissivuilla käytetään
// LandingpageSearch-komponenttia, jossa kentän nimeää osion otsikko.
export const SubpageSearch = () => {
  const { t } = useTranslation();
  const labelId = useId();

  return (
    <WithSideMargins sx={{ paddingY: { xs: 2, sm: 4 } }}>
      <label id={labelId} style={{ color: colors.grey900 }}>
        {t('haku.kehoite')}
      </label>
      <Hakupalkki labelledBy={labelId} showNaytaKaikki={false} />
    </WithSideMargins>
  );
};
