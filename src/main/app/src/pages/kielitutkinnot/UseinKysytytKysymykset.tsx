import { Accordion, AccordionDetails, AccordionSummary, Box } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { Sisalto } from '#/src/components/sivu/Sisalto';
import { LandingpageSection } from '../common/LandingpageSection';
import { colors } from '#/src/colors';

export type UseinKysyttyKysymys = {
  id: string;
  kysymys: string;
  vastaus?: string;
};

// Usein kysytyt kysymykset -osio: kysymykset allekkain harmaina haitareina. Kysymys on haitarin
// otsikko ja vastaus (markdown, voi sisältää muotoiltua tekstiä ja linkkejä) sen sisältö.
// Osiota ei näytetä, jos siinä ei ole kysymyksiä.
export const UseinKysytytKysymykset = ({
  otsikko,
  kysymykset,
}: {
  otsikko?: string;
  kysymykset: Array<UseinKysyttyKysymys>;
}) => {
  return kysymykset.length > 0 ? (
    <LandingpageSection otsikko={otsikko}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, maxWidth: '900px' }}>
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
              <OphTypography
                component="h3"
                variant="body1"
                /**NOTE: ODS:n green2 ei tässä tarjoaisi saavutettavuuden kannalta tarpeeksi kontrastia harmaan taustan kanssa */
                sx={{ color: colors.green700 }}>
                {faq.kysymys}
              </OphTypography>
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
    </LandingpageSection>
  ) : null;
};
