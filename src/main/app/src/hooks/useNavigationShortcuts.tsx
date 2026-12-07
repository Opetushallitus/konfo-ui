import { urls } from 'oph-urls-js';
import { useTranslation } from 'react-i18next';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { SuosikitIcon } from '#/src/components/common/SuosikitIcon';
import { useSuosikitCount } from '#/src/hooks/useSuosikitSelection';
import { isTruthy } from '#/src/tools/utils';

export type ShortcutLink = {
  href: string;
  target?: string;
  startIcon: React.ReactNode;
  children: React.ReactNode;
  // Näytetäänkö linkki myös headerissa. Sivuvalikossa näytetään kaikki linkit.
  showInHeader: boolean;
};

// Headerin ja sivuvalikon linkit näyttöjärjestyksessä. Suosikit-linkki näytetään vain,
// jos suosikkeja on.
export const useNavigationShortcuts = (): Array<ShortcutLink> => {
  const { t } = useTranslation();
  const suosikitCount = useSuosikitCount();

  return [
    suosikitCount > 0 && {
      href: 'suosikit',
      startIcon: <SuosikitIcon />,
      children: t('suosikit.otsikko'),
      showInHeader: true,
    },
    {
      href: urls.url('oma-opintopolku'),
      target: '_blank',
      startIcon: <MaterialIcon icon="account_circle" variant="outlined" />,
      children: t('oma-opintopolku'),
      showInHeader: true,
    },
    {
      href: '/konfo/haku',
      startIcon: <MaterialIcon icon="school" variant="outlined" />,
      children: t('koulutukset-ja-oppilaitokset'),
      showInHeader: false,
    },
  ].filter(isTruthy);
};
