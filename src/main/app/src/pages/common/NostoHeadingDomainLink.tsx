import { OphLink } from '@opetushallitus/oph-design-system';

import { isAbsoluteKonfoUrl } from '#/src/components/common/localizeHref';
import { SmartLink } from '#/src/components/common/SmartLink';
import { NostoHeadingLinkProps } from './NostoHeading';

// Palauttaa absoluuttisen URL:n domainin ilman www-etuliitettä. Suhteellisille URL:eille undefined.
const getDomain = (url: string): string | undefined => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    console.debug(`Invalid URL: ${url}`);
    return undefined;
  }
};

// Laskeutumissivujen (Kielitutkinnot, tutkintojen tunnustaminen) laatikoiden otsikkolinkki
// NostoHeadingille. Konfon ulkopuoliset linkit avautuvat uuteen ikkunaan OphLinkin
// open_in_new-ikonilla, ja absoluuttisen linkin domain näytetään linkkitekstin perässä.
export const NostoHeadingDomainLink = ({
  className,
  href,
  children,
}: NostoHeadingLinkProps) => {
  // Ulkoinen on absoluuttinen linkki, jota SmartLink (localizeHref) ei muuta Konfon sisäiseksi.
  // Suhteelliset linkit ja absoluuttiset Konfo-osoitteet avautuvat samaan ikkunaan.
  const opensInNewTab = href.includes('://') && !isAbsoluteKonfoUrl(href);
  const domain = opensInNewTab ? getDomain(href) : undefined;

  return (
    <OphLink
      component={SmartLink}
      className={className}
      href={href}
      target={opensInNewTab ? '_blank' : undefined}
      sx={{ '&:focus-visible': { outline: 'none' } }}>
      {children}
      {domain && ` (${domain})`}
    </OphLink>
  );
};
