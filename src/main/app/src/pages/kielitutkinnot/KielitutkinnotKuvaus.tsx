import { Box } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';
import { Trans } from 'react-i18next';

export const KielitutkinnotKuvaus = () => {
  return (
    <Box className="hero-kuvaus">
      {/* Käännöksessä kappaleet <p> ja lista <ul><li>, jotka korvataan näillä komponenteilla */}
      <Trans
        i18nKey="kielitutkinnot.kuvaus"
        components={{
          p: <OphTypography variant="body1" component="p" />,
          ul: <ul />,
          li: <OphTypography variant="body1" component="li" />,
        }}
      />
    </Box>
  );
};
