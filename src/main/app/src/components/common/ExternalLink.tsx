import { Link, LinkProps } from '@mui/material';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';

// Ruudunlukijateksti "avautuu uuteen välilehteen" tulee SmartLinkiltä (MUI Linkin oletuskomponentti)
export const ExternalLink = ({ children, ...props }: LinkProps) => {
  return (
    <Link target="_blank" rel="noopener" variant="body1" {...props}>
      {children}
      <MaterialIcon
        icon="open_in_new"
        aria-hidden="true"
        sx={{
          verticalAlign: 'middle',
          marginLeft: '5px',
          marginBottom: '1px',
        }}
      />
    </Link>
  );
};
