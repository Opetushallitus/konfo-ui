import { useId } from 'react';

import { Box } from '@mui/material';
import { PageSectionHeading } from '#/src/components/PageSectionHeading';

// Laskeutumissivun osio otsikkoineen. Kaikilla osioilla sama väli edelliseen osioon ja otsikon
// ja sisällön välillä. Käyttäjä päättää, näytetäänkö osio (esim. ei näytetä, jos se on tyhjä).
// Otsikko nimeää osion, jolloin se on ruudunlukijalle nimetty alue (region-maamerkki).
// headingId:n avulla otsikkoon voi viitata myös osion sisältä (esim. aria-labelledby).
export const LandingpageSection = ({
  otsikko,
  headingId,
  children,
}: {
  otsikko?: string;
  headingId?: string;
  children: React.ReactNode;
}) => {
  const generatedHeadingId = useId();
  const id = headingId ?? generatedHeadingId;
  return (
    <Box component="section" aria-labelledby={id} sx={{ marginTop: { xs: 6, md: 8 } }}>
      <PageSectionHeading component="h2" id={id}>
        {otsikko}
      </PageSectionHeading>
      {children}
    </Box>
  );
};
