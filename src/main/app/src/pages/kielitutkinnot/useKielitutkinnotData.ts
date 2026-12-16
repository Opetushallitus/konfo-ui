import { useMemo } from 'react';

import { useContentful } from '#/src/hooks/useContentful';
import { getOne } from '#/src/tools/getOne';
import {
  toCompleteNosto,
  toNostoOsio,
  toNostoWithKuvaAndTeksti,
  toNostoWithTeksti,
} from '../common/contentfulDataUtils';

// Hakee kielitutkintojen laskeutumissivun tiedot contentfulista ja purkaa viittaukset valmiiksi,
// jotta komponenttien ei tarvitse käsitellä contentfulin tietorakennetta
export const useKielitutkinnotData = () => {
  const { data, isLoading, assetUrl } = useContentful();

  const sivu = useMemo(() => {
    const sivuData = getOne(data.kielitutkinnotLaskeutumissivu);

    return {
      heroKuvaDesktop: assetUrl(sivuData?.kuvaDesktop?.url),
      ykiTestiinOsallistuminen: toNostoOsio(
        data,
        assetUrl,
        toNostoWithKuvaAndTeksti,
        sivuData?.ykiTestiinOsallistuminenOtsikko,
        sivuData?.ykiTestiinOsallistuminenNostot
      ),
      ykiLisatietoa: toNostoOsio(
        data,
        assetUrl,
        toNostoWithTeksti,
        sivuData?.ykiLisatietoaOtsikko,
        sivuData?.ykiLisatietoaNostot
      ),
      ajankohtaista: toNostoOsio(
        data,
        assetUrl,
        toCompleteNosto,
        sivuData?.ajankohtaistaOtsikko,
        sivuData?.ajankohtaistaNostot
      ),
      useinKysytytKysymykset: {
        otsikko: sivuData?.useinKysytytKysymyksetOtsikko,
        // Ohitetaan viittaukset, joita vastaavaa kysymystä ei löydy (esim. julkaisematon)
        kysymykset: (sivuData?.useinKysytytKysymyksetLista ?? []).flatMap((ref) => {
          const faq = data.faq[ref?.id ?? ''];
          return faq ? [{ id: faq.id, kysymys: faq.question, vastaus: faq.answer }] : [];
        }),
      },
      julkaisut: toNostoOsio(
        data,
        assetUrl,
        toNostoWithKuvaAndTeksti,
        sivuData?.julkaisutOtsikko,
        sivuData?.julkaisutNostot
      ),
      yhteystiedot: {
        otsikko: sivuData?.yhteystiedotOtsikko,
        sisalto: sivuData?.yhteystiedotSisalto,
      },
    };
  }, [data, assetUrl]);

  return { ...sivu, isLoading };
};
