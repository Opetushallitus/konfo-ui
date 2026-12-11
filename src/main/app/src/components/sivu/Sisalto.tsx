import { EmbeddedUseinKysytytKysymykset } from './EmbeddedUseinKysytytKysymykset';
import { SisaltoBase, SisaltoBaseProps } from './SisaltoBase';

export const Sisalto = ({
  embedsEnabled,
  ...props
}: SisaltoBaseProps & { embedsEnabled?: boolean }) => (
  <SisaltoBase
    {...props}
    ukkListComponent={embedsEnabled ? EmbeddedUseinKysytytKysymykset : undefined}
  />
);
