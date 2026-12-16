import { OphLink } from '@opetushallitus/oph-design-system';

import { SmartLink } from '#/src/components/common/SmartLink';
import { PaperHeadingLinkProps } from './PaperHeading';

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
// PaperHeadingille. Konfon ulkopuoliset linkit avautuvat uuteen ikkunaan OphLinkin
// open_in_new-ikonilla, ja absoluuttisen linkin domain näytetään linkkitekstin perässä.
export const NostoHeadingDomainLink = ({
  className,
  href,
  children,
}: PaperHeadingLinkProps) => {
  const opensInNewTab = !href.includes('/konfo');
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
