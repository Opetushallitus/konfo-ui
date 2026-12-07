import { useMemo } from 'react';

import { useContentful } from '#/src/hooks/useContentful';
import { getOne } from '#/src/tools/getOne';
import { ContentfulData } from '#/src/types/ContentfulTypes';
import { NostoRef } from '../common/types';
import { toCompleteNosto, toNostoOsio } from '../common/contentfulDataUtils';

// Hakee uuden etusivun tiedot contentfulista ja purkaa viittaukset (nostot, linkit, kuvat) valmiiksi,
// jotta komponenttien ei tarvitse käsitellä contentfulin tietorakennetta
export const useOpintopolkuEtusivuData = () => {
  const { data, isLoading, assetUrl } = useContentful();

  const etusivu = useMemo(() => {
    const etusivuData = getOne(data.opintopolkuEtusivu);

    const toOsio = (otsikko?: string, nostoRefs?: Array<NostoRef>) =>
      toNostoOsio(data, assetUrl, toCompleteNosto, otsikko, nostoRefs);

    return {
      heroKuvaDesktop: assetUrl(etusivuData?.kuvaDesktop?.url),
      heroKuvaMobiili: assetUrl(etusivuData?.kuvaMobiili?.url),
      koulutustieto: toOsio(
        etusivuData?.koulutustietoOtsikko,
        etusivuData?.koulutustietoNostot
      ),
      kirjautuneenPalvelut: toOsio(
        etusivuData?.kirjautuneenPalvelutOtsikko,
        etusivuData?.kirjautuneenPalvelutNostot
      ),
      muutPalvelut: toOsio(
        etusivuData?.muutPalvelutOtsikko,
        etusivuData?.muutPalvelutNostot
      ),
    };
  }, [data, assetUrl]);

  return { ...etusivu, isLoading };
};

// Ohitetaan viittaukset, joita vastaavaa nostoa ei löydy (esim. julkaisematon nosto)
export const resolveNostot = (data: ContentfulData, nostoRefs: Array<NostoRef>) =>
  nostoRefs.flatMap((ref) => data.nosto[ref?.id ?? ''] ?? []);
