import { useId } from 'react';

import { Box } from '@mui/material';
import { Heading, HeadingBoundary } from '#/src/components/Heading';

// Laskeutumissivun osio otsikkoineen. Kaikilla osioilla sama väli edelliseen osioon ja otsikon
// ja sisällön välillä. Käyttäjä päättää, näytetäänkö osio (esim. ei näytetä, jos se on tyhjä).
// Otsikko nimeää osion, jolloin se on ruudunlukijalle nimetty alue (region-maamerkki).
// Ilman otsikkoa osiota ei nimetä, eikä tyhjää otsikkoelementtiä renderöidä.
// Otsikkotasot määräytyvät HeadingBoundaryjen mukaan: osion otsikko on sivun otsikkoa tasoa
// alempana ja osion sisällön otsikot (esim. nostot) vielä tasoa alempana. Ilman osion otsikkoa
// sisällön otsikot ovat osion otsikon tasolla, jotta otsikkotasoja ei hypätä yli.
export const LandingpageSection = ({
  otsikko,
  children,
}: {
  otsikko?: string;
  children: React.ReactNode;
}) => {
  const headingId = useId();
  return (
    <HeadingBoundary>
      <Box
        component={otsikko ? 'section' : 'div'}
        aria-labelledby={otsikko ? headingId : undefined}
        sx={{ marginTop: { xs: 6, md: 8 } }}>
        {otsikko ? (
          <>
            <Heading id={headingId} variant="h2" sx={{ marginBottom: { xs: 3, md: 4 } }}>
              {otsikko}
            </Heading>
            <HeadingBoundary>{children}</HeadingBoundary>
          </>
        ) : (
          children
        )}
      </Box>
    </HeadingBoundary>
  );
};
