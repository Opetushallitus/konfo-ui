import { parseArrayField } from '#/src/tools/utils';
import {
  ContentfulData,
  ContentfulLink,
  ContentfulNosto,
} from '#/src/types/ContentfulTypes';
import { NostoType, SivuOsio, NostoRef } from '../common/types';

// Ohitetaan viittaukset, joita vastaavaa nostoa ei löydy (esim. julkaisematon nosto)
export const resolveNostot = (data: ContentfulData, nostoRefs: Array<NostoRef>) =>
  nostoRefs.flatMap((ref) => data.nosto[ref?.id ?? ''] ?? []);

// Ohitetaan viittaukset, joita vastaavaa linkkiä ei löydy (esim. julkaisematon linkki)
const resolveLinkit = (nosto: ContentfulNosto, data: ContentfulData) =>
  nosto?.linkit?.flatMap((linkRef) => data.linkki[linkRef?.id ?? ''] ?? []);

export const toLinkit = (nosto: ContentfulNosto, data: ContentfulData) =>
  resolveLinkit(nosto, data)?.map((linkki) => ({
    id: linkki.id,
    href: linkki.href,
    teksti: linkki.teksti,
    title: linkki.title,
    variant: linkki.variant,
  }));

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
    linkit: toLinkit(nosto, data),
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

export const toFaq = (data: ContentfulData, ukkList?: Array<ContentfulLink>) =>
  // Ohitetaan viittaukset, joita vastaavaa kysymystä ei löydy (esim. julkaisematon)
  (ukkList ?? []).flatMap((ref) => {
    const faq = data.faq[ref?.id ?? ''];
    return faq ? [{ id: faq.id, kysymys: faq.question, vastaus: faq.answer }] : [];
  });
