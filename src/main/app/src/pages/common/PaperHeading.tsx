import { OphLink, OphTypography } from '@opetushallitus/oph-design-system';

import { SmartLink } from '#/src/components/common/SmartLink';
import { PAPER_LINK_CLASS } from './utils';

const PaperHeadingContent = ({
  children,
  to,
  linkShouldOpenInNewTab,
}: {
  children: React.ReactNode;
  to?: string;
  linkShouldOpenInNewTab?: boolean;
}) => {
  const target = linkShouldOpenInNewTab ? '_blank' : '';
  return (
    <>
      {to ? (
        <OphLink
          component={SmartLink}
          className={PAPER_LINK_CLASS}
          href={to}
          target={target}
          sx={{
            '&:focus-visible': {
              outline: 'none',
            },
          }}>
          {children}
        </OphLink>
      ) : (
        <>{children}</>
      )}
    </>
  );
};

const parseExternalURL = (to?: string): URL | undefined => {
  if (to) {
    try {
      return new URL(to);
    } catch (error) {
      console.debug(error);
      return undefined;
    }
  }
};

const otsikkoWithExternalDomain = (
  linkShouldOpenInNewTab?: boolean,
  otsikko?: string,
  to?: string
): string => {
  const parsedURL = parseExternalURL(to);

  const domain =
    parsedURL && linkShouldOpenInNewTab
      ? parsedURL?.hostname?.replace('www.', '')
      : undefined;

  const domainStr = domain ? ` (${domain})` : '';
  return `${otsikko ?? ''}${domainStr}`;
};

// Laatikon otsikko on laatikon ainoa linkki. Linkin ::after-elementti venytetään koko laatikon
// kokoiseksi (LINK_PAPER_SX), jolloin koko laatikko on klikattava, mutta ruudunlukija lukee
// linkin nimeksi vain otsikon.
export const PaperHeading = ({
  color = 'inherit',
  fontWeight = 600,
  fontSize = '24px',
  to,
  otsikko,
}: {
  color?: string;
  fontWeight?: number;
  fontSize?: string;
  to?: string;
  otsikko?: string;
}) => {
  const isKonfoLink = to?.includes('/konfo');
  return (
    <OphTypography
      component="h3"
      sx={{
        fontSize,
        color,
        fontWeight,
        wordBreak: 'break-word',
      }}>
      <PaperHeadingContent to={to} linkShouldOpenInNewTab={!isKonfoLink}>
        {otsikkoWithExternalDomain(!isKonfoLink, otsikko, to)}
      </PaperHeadingContent>
    </OphTypography>
  );
};
