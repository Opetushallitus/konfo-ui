import { useMemo } from 'react';

import { useContentful } from '#/src/hooks/useContentful';
import { getOne } from '#/src/tools/getOne';
import { ContentfulData, ContentfulNosto } from '#/src/types/ContentfulTypes';
import { parseArrayField } from '#/src/tools/utils';
import { NostoType, SivuOsio, NostoRef } from '../common/types';

const toEtusivuNosto =
  (data: ContentfulData, assetUrl: (url?: string) => string | undefined) =>
  (nosto: ContentfulNosto): NostoType => ({
    id: nosto.id,
    otsikko: nosto.otsikko,
    teksti: nosto.teksti,
    kuvaUrl: assetUrl(nosto.kuva?.url),
    color: nosto.color,
    tyyppi: nosto.tyyppi,
    asiasanat: parseArrayField(nosto.asiasanat),
    julkaisuaika: nosto.julkaisuaika,
    linkit: nosto.linkit?.map((linkRef) => {
      const linkki = data.linkki[linkRef.id ?? ''];
      return {
        id: linkki.id,
        teksti: linkki.teksti,
        href: linkki.href,
        variant: linkki.variant,
      };
    }),
  });

// Muodostaa osion otsikosta ja nostoviittauksista. Käytetään myös muilla contentful-sivuilla,
// joilla on samanlaisia nosto-osioita (esim. kielitutkintojen laskeutumissivu).
export const toNostoOsio = (
  data: ContentfulData,
  assetUrl: (url?: string) => string | undefined,
  otsikko?: string,
  nostoRefs: Array<NostoRef> = []
): SivuOsio => ({
  otsikko,
  nostot: resolveNostot(data, nostoRefs).map(toEtusivuNosto(data, assetUrl)),
});

// Hakee uuden etusivun tiedot contentfulista ja purkaa viittaukset (nostot, linkit, kuvat) valmiiksi,
// jotta komponenttien ei tarvitse käsitellä contentfulin tietorakennetta
export const useOpintopolkuEtusivuData = () => {
  const { data, isLoading, assetUrl } = useContentful();

  const etusivu = useMemo(() => {
    const etusivuData = getOne(data.opintopolkuEtusivu);

    const toOsio = (otsikko?: string, nostoRefs?: Array<NostoRef>) =>
      toNostoOsio(data, assetUrl, otsikko, nostoRefs);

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
