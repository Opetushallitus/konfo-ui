import { useId } from 'react';

import { Box } from '@mui/material';
import { PageSectionHeading } from '#/src/components/PageSectionHeading';

// Laskeutumissivun osio otsikkoineen. Kaikilla osioilla sama väli edelliseen osioon ja otsikon
// ja sisällön välillä. Käyttäjä päättää, näytetäänkö osio (esim. ei näytetä, jos se on tyhjä).
// Otsikko nimeää osion, jolloin se on ruudunlukijalle nimetty alue (region-maamerkki).
// headingId:n avulla otsikkoon voi viitata myös osion sisältä (esim. aria-labelledby).
// Ilman otsikkoa osiota ei nimetä, jolloin se ei ole maamerkki.
export const LandingpageSection = ({
  otsikko,
  children,
}: {
  otsikko?: string;
  children: React.ReactNode;
}) => {
  const headingId = useId();
  return (
    <Box
      component={otsikko ? 'section' : 'div'}
      aria-labelledby={otsikko ? headingId : undefined}
      sx={{ marginTop: { xs: 6, md: 8 } }}>
      {otsikko ? (
        <PageSectionHeading component="h2" id={headingId}>
          {otsikko}
        </PageSectionHeading>
      ) : null}
      {children}
    </Box>
  );
};
