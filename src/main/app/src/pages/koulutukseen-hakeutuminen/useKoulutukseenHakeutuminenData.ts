import { useMemo } from 'react';

import { useContentful } from '#/src/hooks/useContentful';
import { getOne } from '#/src/tools/getOne';

// Hakee koulutukseen hakeutumisen laskeutumissivun tiedot contentfulista ja purkaa viittaukset
// valmiiksi, jotta komponenttien ei tarvitse käsitellä contentfulin tietorakennetta
export const useKoulutukseenHakeutuminenData = () => {
  const { data, isLoading, assetUrl } = useContentful();

  const sivu = useMemo(() => {
    const sivuData = getOne(data.koulutukseenHakeutuminenLaskeutumissivu);

    return {
      heroKuvaDesktop: assetUrl(sivuData?.kuvaDesktop?.url),
      heroKuvaMobiili: assetUrl(sivuData?.kuvaMobiili?.url),
    };
  }, [data, assetUrl]);

  return { ...sivu, isLoading };
};
