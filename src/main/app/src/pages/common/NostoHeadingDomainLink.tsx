import { OphLink } from '@opetushallitus/oph-design-system';

import { isExternalHref } from '#/src/components/common/localizeHref';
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
  title,
  children,
}: NostoHeadingLinkProps) => {
  // SmartLink avaa Konfon ulkopuoliset linkit uuteen välilehteen.
  const domain = isExternalHref(href) ? getDomain(href) : undefined;

  return (
    <OphLink
      component={SmartLink}
      className={className}
      href={href}
      title={title}
      sx={{ '&:focus-visible': { outline: 'none' } }}>
      {children}
      {domain && ` (${domain})`}
    </OphLink>
  );
};
