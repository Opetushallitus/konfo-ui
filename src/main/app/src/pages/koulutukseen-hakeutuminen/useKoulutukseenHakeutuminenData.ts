import { useMemo } from 'react';

import { useContentful } from '#/src/hooks/useContentful';
import { getOne } from '#/src/tools/getOne';

import { toCompleteNosto, toNostoOsio } from '../common/contentfulDataUtils';

// Hakee koulutukseen hakeutumisen laskeutumissivun tiedot contentfulista ja purkaa viittaukset
// valmiiksi, jotta komponenttien ei tarvitse käsitellä contentfulin tietorakennetta
export const useKoulutukseenHakeutuminenData = () => {
  const { data, isLoading, assetUrl } = useContentful();

  const sivu = useMemo(() => {
    const sivuData = getOne(data.koulutukseenHakeutuminenLaskeutumissivu);

    return {
      heroKuvaDesktop: assetUrl(sivuData?.kuvaDesktop?.url),
      heroKuvaMobiili: assetUrl(sivuData?.kuvaMobiili?.url),
      // Ylätason nostoilla ei ole otsikkoa
      ylatasonNostot: toNostoOsio(
        data,
        assetUrl,
        toCompleteNosto,
        undefined,
        sivuData?.ylatasonNostot
      ),
      ajankohtaista: toNostoOsio(
        data,
        assetUrl,
        toCompleteNosto,
        sivuData?.ajankohtaistaOtsikko,
        sivuData?.ajankohtaistaNostot
      ),
      ohjeetJaTuki: toNostoOsio(
        data,
        assetUrl,
        toCompleteNosto,
        sivuData?.ohjeetJaTukiOtsikko,
        sivuData?.ohjeetJaTukiNostot
      ),
      oikopolut: {
        otsikko: sivuData?.oikopolutOtsikko,
        // Ohitetaan viittaukset, joita vastaavaa sisältöä ei löydy (esim. julkaisematon)
        sisallot: (sivuData?.oikopolutSisallot ?? []).flatMap((ref) => {
          const sisalto = data.content[ref?.id ?? ''];
          return sisalto ? [sisalto] : [];
        }),
      },
    };
  }, [data, assetUrl]);

  return { ...sivu, isLoading };
};
