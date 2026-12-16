import { useId } from 'react';

import { Box } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';
import { HorizontalLine } from './HorizontalLine';
import { Heading, HeadingBoundary } from '#/src/components/Heading';

export type YhteystiedotType = {
  otsikko?: string;
  sisalto?: string;
};

export const Yhteystiedot = ({ yhteystiedot }: { yhteystiedot: YhteystiedotType }) => {
  const headingId = useId();
  // Ei näytetä pelkkää otsikkoa jos ei ole yhteystietoja
  return yhteystiedot?.sisalto ? (
    <HeadingBoundary>
      <Box
        component="section"
        aria-labelledby={headingId}
        sx={{
          marginTop: { xs: 6, md: 8 },
          marginBottom: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}>
        <Heading variant="h2" id={headingId} sx={{ marginBottom: 0 }}>
          {yhteystiedot?.otsikko}
        </Heading>
        <HorizontalLine />
        <OphTypography
          sx={{
            typography: 'cardHeadingSmall',
            maxWidth: '600px',
          }}>
          {yhteystiedot?.sisalto}
        </OphTypography>
      </Box>
    </HeadingBoundary>
  ) : null;
};
