import { urls } from 'oph-urls-js';
import { useTranslation } from 'react-i18next';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { SuosikitIcon } from '#/src/components/common/SuosikitIcon';
import { TextButtonLinkProps } from '#/src/components/common/TextButtonLink';
import { useSuosikitCount } from '#/src/hooks/useSuosikitSelection';
import { isTruthy } from '../tools/utils';
import { ophColors } from '@opetushallitus/oph-design-system';

type ShortcutLink = Pick<
  TextButtonLinkProps,
  'href' | 'target' | 'startIcon' | 'children'
>;

// Headerin ja sivuvalikon linkit näyttöjärjestyksessä. Sivuvalikossa näytetään kaikki linkit,
// headerissa vain osa. Suosikit-linkki näytetään vain, jos suosikkeja on.
export const useNavigationShortcuts = (
  placement: 'header' | 'sidemenu'
): Array<ShortcutLink> => {
  const { t } = useTranslation();
  const suosikitCount = useSuosikitCount();
  const inSidemenu = placement === 'sidemenu';

  return [
    suosikitCount > 0 && {
      href: 'suosikit',
      startIcon: (
        <SuosikitIcon badgeColor={inSidemenu ? ophColors.green2 : ophColors.green1} />
      ),
      children: t('suosikit.otsikko'),
    },
    {
      href: urls.url('oma-opintopolku'),
      target: '_blank',
      startIcon: <MaterialIcon icon="account_circle" variant="outlined" />,
      children: t('oma-opintopolku'),
    },
    inSidemenu && {
      href: 'haku',
      startIcon: <MaterialIcon icon="school" variant="outlined" />,
      children: t('koulutukset-ja-oppilaitokset'),
    },
  ].filter(isTruthy);
};
