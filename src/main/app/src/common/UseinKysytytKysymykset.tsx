import { ophColors } from '@opetushallitus/oph-design-system';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  SxProps,
} from '@mui/material';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { Sisalto } from '#/src/components/sivu/Sisalto';
import { LandingpageSection } from '../pages/common/LandingpageSection';
import { colors } from '#/src/colors';
import { Heading } from '#/src/components/Heading';

export type UseinKysyttyKysymys = {
  id: string;
  kysymys: string;
  vastaus?: string;
};

// Usein kysytyt kysymykset -osio: kysymykset allekkain harmaina haitareina. Kysymys on haitarin
// otsikko ja vastaus (markdown, voi sisältää muotoiltua tekstiä ja linkkejä) sen sisältö.
export const UseinKysytytKysymykset = ({
  kysymykset,
  sx,
}: {
  kysymykset: Array<UseinKysyttyKysymys>;
  sx?: SxProps;
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        maxWidth: '900px',
        ...sx,
      }}>
      {kysymykset.map((faq) => (
        <Accordion
          key={faq.id}
          disableGutters
          elevation={0}
          sx={{
            backgroundColor: colors.backgroundGrey,
            color: ophColors.grey900,
            borderRadius: '4px',
            '&::before': { display: 'none' },
          }}>
          <AccordionSummary
            expandIcon={<MaterialIcon icon="expand_more" />}
            sx={{ paddingX: 2.5, paddingY: 0.5 }}>
            <Heading
              variant="body1"
              /**NOTE: ODS:n green2 ei tässä tarjoaisi saavutettavuuden kannalta tarpeeksi kontrastia harmaan taustan kanssa */
              sx={{ color: colors.green700 }}>
              {faq.kysymys}
            </Heading>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              paddingX: 3,
              paddingBottom: 2,
              paddingTop: 1,
            }}>
            <Sisalto content={faq.vastaus} />
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export const UseinKysytytKysymyksetWithHeading = ({
  otsikko,
  kysymykset,
}: {
  otsikko?: string;
  kysymykset: Array<UseinKysyttyKysymys>;
}) => {
  // Osiota ei näytetä, jos siinä ei ole kysymyksiä.
  return kysymykset.length > 0 ? (
    <LandingpageSection otsikko={otsikko}>
      <UseinKysytytKysymykset kysymykset={kysymykset} />
    </LandingpageSection>
  ) : null;
};
