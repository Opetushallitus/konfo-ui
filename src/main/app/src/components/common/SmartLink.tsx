import React from 'react';

// Muna-kana-ongelma: Tätä komponenttia käytetään theme.ts:ssä, missä määritellään myös oma
// styled-funktio, joka tarvitsee CustomTheme-tyypin. Ei siis voida importoida omaa
// styled-funktiota tässä (eikä AccessibleInvisibleText-komponenttia, joka käyttää sitä).
// eslint-disable-next-line no-restricted-imports
import { styled } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom';

import { defaultLanguage, supportedLanguages } from '#/src/tools/i18n';

import { isExternalHref, localizeHref } from './localizeHref';
import { visuallyHidden } from '@mui/utils';

type Props = Omit<RouterLinkProps, 'to'> & {
  href?: string | null;
};

const UnstyledRouterLink = styled(RouterLink)({
  all: 'unset',
  cursor: 'pointer',
});

const VisuallyHiddenText = styled('span')(visuallyHidden);

// Linkki, joka lokalisoi sovelluksen sisäiset polut. Konfon ulkopuoliset linkit avautuvat
// oletuksena uuteen välilehteen. Uuteen välilehteen avautuviin linkkeihin lisätään
// ruudunlukijalle teksti "avautuu uuteen välilehteen".
export const SmartLink = React.forwardRef<HTMLAnchorElement, Props>(
  ({ href, target, rel, children, ...rest }, ref) => {
    const { t, i18n } = useTranslation();
    const currentLng = i18n.language;
    const linkLng = supportedLanguages.includes(currentLng)
      ? currentLng
      : defaultLanguage;
    const realTo = localizeHref(href, linkLng);

    const isExternal = isExternalHref(href);
    const realTarget = target ?? (isExternal ? '_blank' : undefined);
    const realRel = rel ?? (isExternal ? 'noopener noreferrer' : undefined);
    const opensInNewTab = realTarget === '_blank';

    return (
      <UnstyledRouterLink
        ref={ref}
        to={realTo}
        target={realTarget}
        rel={realRel}
        {...rest}>
        {children}
        {opensInNewTab && (
          <VisuallyHiddenText>{` (${t('avautuu-uuteen-valilehteen')})`}</VisuallyHiddenText>
        )}
      </UnstyledRouterLink>
    );
  }
);
