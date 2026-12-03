import { OphTypography } from '@opetushallitus/oph-design-system';

import { SmartLink } from '#/src/components/common/SmartLink';
import { PAPER_LINK_CLASS } from './utils';

export type PaperHeadingLinkProps = {
  className?: string;
  href: string;
  children: React.ReactNode;
};

// Laatikon otsikko on laatikon ainoa linkki. Linkin ::after-elementti venytetään koko laatikon
// kokoiseksi (LINK_PAPER_SX), jolloin koko laatikko on klikattava, mutta ruudunlukija lukee
// linkin nimeksi vain otsikon. Linkkikomponentin voi vaihtaa linkComponent-propilla.
export const PaperHeading = ({
  color = 'inherit',
  fontWeight = 400,
  fontSize = '18px',
  to,
  otsikko,
  linkComponent: LinkComponent = SmartLink,
}: {
  color?: string;
  fontWeight?: number;
  fontSize?: string;
  to?: string;
  otsikko?: string;
  linkComponent?: React.ComponentType<PaperHeadingLinkProps>;
}) => (
  <OphTypography component="h3" sx={{ fontSize, color, fontWeight }}>
    {to ? (
      <LinkComponent className={PAPER_LINK_CLASS} href={to}>
        {otsikko}
      </LinkComponent>
    ) : (
      otsikko
    )}
  </OphTypography>
);
