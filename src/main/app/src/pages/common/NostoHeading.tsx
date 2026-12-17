import { Heading } from '#/src/components/Heading';
import { SmartLink } from '#/src/components/common/SmartLink';
import { PAPER_LINK_CLASS } from './utils';

export type NostoHeadingLinkProps = {
  className?: string;
  href: string;
  title?: string;
  children: React.ReactNode;
};

// Laatikon otsikko on laatikon ainoa linkki. Linkin ::after-elementti venytetään koko laatikon
// kokoiseksi (LINK_PAPER_SX), jolloin koko laatikko on klikattava, mutta ruudunlukija lukee
// linkin nimeksi vain otsikon. Linkkikomponentin voi vaihtaa linkComponent-propilla.
// Otsikkotaso tulee HeadingBoundarysta (ks. LandingpageSection).
export const NostoHeading = ({
  color = 'inherit',
  size = 'small',
  to,
  title,
  otsikko,
  linkComponent: LinkComponent = SmartLink,
}: {
  color?: string;
  size?: 'medium' | 'small';
  to?: string;
  // Linkin title-attribuutti
  title?: string;
  otsikko?: string;
  linkComponent?: React.ComponentType<NostoHeadingLinkProps>;
}) => (
  <Heading
    variant="body1"
    sx={{
      typography: size === 'medium' ? 'cardHeadingMedium' : 'cardHeadingSmall',
      color,
    }}>
    {to ? (
      <LinkComponent className={PAPER_LINK_CLASS} href={to} title={title}>
        {otsikko}
      </LinkComponent>
    ) : (
      otsikko
    )}
  </Heading>
);
