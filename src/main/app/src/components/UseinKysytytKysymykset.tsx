import { ophColors } from '@opetushallitus/oph-design-system';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  SxProps,
  Typography,
} from '@mui/material';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { Sisalto } from '#/src/components/sivu/Sisalto';
import { colors } from '#/src/colors';
import { useHeadingLevel } from '#/src/components/useHeadingLevel';

export type UseinKysyttyKysymys = {
  id: string;
  kysymys: string;
  vastaus?: string;
};

// Usein kysytyt kysymykset -osio: kysymykset allekkain harmaina haitareina. Kysymys on haitarin
// otsikko ja vastaus (markdown, voi sisältää muotoiltua tekstiä ja linkkejä) sen sisältö.
// Haitarin otsikkotaso määräytyy HeadingBoundaryjen mukaan. Kun disableHeadings on päällä
// (esim. markdowniin upotettuna, jossa ympäröivää otsikkotasoa ei tunneta), kysymykset
// renderöidään otsikoiden sijaan div-elementteinä, jotta otsikkohierarkia ei rikkoudu.
export const UseinKysytytKysymykset = ({
  kysymykset,
  sx,
  disableHeadings = false,
}: {
  kysymykset: Array<UseinKysyttyKysymys>;
  sx?: SxProps;
  disableHeadings?: boolean;
}) => {
  const { level, component } = useHeadingLevel();
  if (!disableHeadings && level === 0) {
    throw new Error('UseinKysytytKysymykset used outside HeadingBoundary!');
  }
  // MUI:n Accordion käärii AccordionSummaryn oletuksena h3-elementtiin, joten otsikkotaso
  // asetetaan sille eikä haitarin sisälle lisätä erillistä otsikkoa.
  const headingSlotProps: { component: React.ElementType; 'aria-level'?: number } =
    disableHeadings ? { component: 'div' } : { component, 'aria-level': level };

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
          slotProps={{ heading: headingSlotProps }}
          sx={{
            backgroundColor: colors.backgroundGrey,
            color: ophColors.grey900,
            borderRadius: '4px',
            '&::before': { display: 'none' },
          }}>
          <AccordionSummary
            expandIcon={<MaterialIcon icon="expand_more" />}
            sx={{ paddingX: 2.5, paddingY: 0.5 }}>
            <Typography
              variant="body1"
              component="span"
              /**NOTE: ODS:n green2 ei tässä tarjoaisi saavutettavuuden kannalta tarpeeksi kontrastia harmaan taustan kanssa */
              sx={{ color: colors.green700 }}>
              {faq.kysymys}
            </Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              paddingX: 3,
              paddingBottom: 2,
              paddingTop: 1,
            }}>
            <Sisalto
              content={faq.vastaus}
              additionalOverrides={{
                'ukk-list': {
                  component: () => null,
                },
              }}
            />
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};
