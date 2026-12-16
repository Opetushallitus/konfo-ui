import { parseArrayField } from '#/src/tools/utils';
import { ContentfulData, ContentfulNosto } from '#/src/types/ContentfulTypes';
import { NostoType, SivuOsio, NostoRef } from '../common/types';
import { resolveNostot } from '../opintopolku-etusivu/useOpintopolkuEtusivuData';

export const toLinkit = (nosto: ContentfulNosto, data: ContentfulData) => {
  return nosto?.linkit?.map((linkRef) => {
    const linkki = data.linkki[linkRef.id ?? ''];
    return {
      id: linkki.id,
      href: linkki.href,
      variant: linkki.variant,
    };
  });
};

export const toNostoBase = (data: ContentfulData, nosto: ContentfulNosto) => ({
  id: nosto.id,
  otsikko: nosto.otsikko,
  linkit: toLinkit(nosto, data),
});

export const toNostoWithKuvaAndTeksti =
  (data: ContentfulData, assetUrl: (url?: string) => string | undefined) =>
  (nosto: ContentfulNosto): NostoType => ({
    ...toNostoBase(data, nosto),
    teksti: nosto.teksti,
    kuvaUrl: assetUrl(nosto.kuva?.url),
  });

export const toNostoWithTeksti =
  (data: ContentfulData, _: (url?: string) => string | undefined) =>
  (nosto: ContentfulNosto): NostoType => ({
    ...toNostoBase(data, nosto),
    teksti: nosto.teksti,
  });

export const toCompleteNosto =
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
  toNosto: (
    data: ContentfulData,
    assetUrl: (url?: string) => string | undefined
  ) => (nosto: ContentfulNosto) => NostoType,
  otsikko?: string,
  nostoRefs: Array<NostoRef> = []
): SivuOsio => ({
  otsikko,
  nostot: resolveNostot(data, nostoRefs).map(toNosto(data, assetUrl)),
});
