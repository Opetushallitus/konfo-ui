import { useId } from 'react';

import { PageSectionHeading } from '#/src/components/PageSectionHeading';
import { Box } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';
import { HorizontalLine } from './HorizontalLine';
import { theme } from '#/src/theme';

export type YhteystiedotType = {
  otsikko?: string;
  sisalto?: string;
};

export const Yhteystiedot = ({ yhteystiedot }: { yhteystiedot: YhteystiedotType }) => {
  const headingId = useId();
  return (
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
      <PageSectionHeading
        component="h2"
        id={headingId}
        sx={{
          marginBottom: 0,
          [theme.breakpoints.down('md')]: {
            marginBottom: 0,
          },
        }}>
        {yhteystiedot?.otsikko}
      </PageSectionHeading>
      <HorizontalLine />
      <OphTypography
        sx={{
          typography: 'cardHeadingSmall',
          maxWidth: '600px',
        }}>
        {yhteystiedot?.sisalto}
      </OphTypography>
    </Box>
  );
};
