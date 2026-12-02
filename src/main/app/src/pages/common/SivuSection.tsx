import { useId } from 'react';

import { Box } from '@mui/material';
import { PageSectionHeading } from '#/src/components/PageSectionHeading';
import { SivuOsio } from './types';
import { theme } from '#/src/theme';

// Etusivun osio otsikkoineen. Osiota ei näytetä, jos siinä ei ole nostoja.
// Otsikko nimeää osion, jolloin se on ruudunlukijalle nimetty alue (region-maamerkki).
export const SivuSection = ({
  osio,
  children,
}: {
  osio: SivuOsio;
  children: React.ReactNode;
}) => {
  const headingId = useId();
  return osio.nostot.length > 0 ? (
    <Box
      component="section"
      aria-labelledby={headingId}
      sx={{
        marginTop: 8,
        [theme.breakpoints.down('md')]: {
          marginTop: 6,
        },
      }}>
      <PageSectionHeading component="h2" id={headingId}>
        {osio.otsikko}
      </PageSectionHeading>
      {children}
    </Box>
  ) : null;
};
