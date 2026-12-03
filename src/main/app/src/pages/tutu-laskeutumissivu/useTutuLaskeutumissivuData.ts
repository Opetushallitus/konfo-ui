import { useMemo } from 'react';

import { useContentful } from '#/src/hooks/useContentful';
import { getOne } from '#/src/tools/getOne';
import { ContentfulData, ContentfulNosto } from '#/src/types/ContentfulTypes';
import { NostoType } from '../common/types';
import { toLinkit, toNostoBase, toNostoOsio } from '../common/contentfulDataUtils';

export type OsioWithSingleNosto = {
  otsikko?: string;
  nosto: NostoType;
};

const toNosto =
  (data: ContentfulData, _: (url?: string) => string | undefined) =>
  (nosto: ContentfulNosto): NostoType =>
    toNostoBase(data, nosto);

const toNostoWithKuva =
  (data: ContentfulData, assetUrl: (url?: string) => string | undefined) =>
  (nosto: ContentfulNosto): NostoType => ({
    ...toNostoBase(data, nosto),
    kuvaUrl: assetUrl(nosto.kuva?.url),
  });

// Hakee uuden tutu-laskeutumissivun tiedot contentfulista ja purkaa viittaukset (nostot, linkit, kuvat) valmiiksi,
// jotta komponenttien ei tarvitse käsitellä contentfulin tietorakennetta
export const useTutuLaskeutumissivuData = () => {
  const { data, isLoading, assetUrl } = useContentful();

  const etusivu = useMemo(() => {
    const tutuLaskeutumissivuData = getOne(data.tutkintojenTunnustaminenLaskeutumissivu);

    const toSingleNosto = (nosto: ContentfulNosto): NostoType => ({
      id: nosto?.id,
      otsikko: nosto?.otsikko,
      teksti: nosto?.teksti,
      kuvaUrl: assetUrl(nosto?.kuva?.url),
      tyyppi: nosto?.tyyppi,
      linkit: toLinkit(nosto, data),
    });

    return {
      heroKuvaDesktop: assetUrl(tutuLaskeutumissivuData?.kuvaDesktop?.url),
      heroKuvaMobiili: assetUrl(tutuLaskeutumissivuData?.kuvaMobiili?.url),
      tutuPalveluopas: {
        otsikko: tutuLaskeutumissivuData?.paatoksenTarveOtsikko,
        nosto: toSingleNosto(
          data.nosto[tutuLaskeutumissivuData?.paatoksenTarveNosto?.id ?? '']
        ),
      },
      paatoksenHakeminen: toNostoOsio(
        data,
        assetUrl,
        toNostoWithKuva,
        tutuLaskeutumissivuData?.paatoksenHakeminenOtsikko,
        tutuLaskeutumissivuData?.paatoksenHakeminenKortit
      ),
      tutuUKK: toNostoOsio(
        data,
        assetUrl,
        toNosto,
        tutuLaskeutumissivuData?.useinKysytytKysymyksetOtsikko,
        tutuLaskeutumissivuData?.useinKysytytKysymyksetLista
      ),
      videot: toNostoOsio(
        data,
        assetUrl,
        toNostoWithKuva,
        tutuLaskeutumissivuData?.videotOtsikko,
        tutuLaskeutumissivuData?.videot
      ),
      yhteystiedot: {
        otsikko: tutuLaskeutumissivuData?.yhteystiedotOtsikko,
        sisalto: tutuLaskeutumissivuData?.yhteystiedotSisalto,
      },
    };
  }, [data, assetUrl]);

  return { ...etusivu, isLoading };
};
