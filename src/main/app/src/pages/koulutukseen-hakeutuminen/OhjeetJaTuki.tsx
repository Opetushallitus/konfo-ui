import { Avatar, Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { colors } from '#/src/colors';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';

import { LandingpageSection } from '../common/LandingpageSection';
import { NostoHeading } from '../common/NostoHeading';
import { SivuOsio } from '../common/types';
import { LINK_PAPER_SX } from '../common/utils';

// Korttien väri, jos nostolle ei ole valittu väriä
const DEFAULT_COLOR = ophColors.green2;

// Ohjeet ja tuki -osio: värilliset kortit kuten vanhan etusivun Palvelut-osiossa, mutta
// nostoista. Koko kortti on linkki otsikon linkin venytetyn ::after-elementin avulla.
export const OhjeetJaTuki = ({ osio }: { osio: SivuOsio }) =>
  osio.nostot.length > 0 ? (
    <LandingpageSection otsikko={osio.otsikko}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          gap: 4,
        }}>
        {osio.nostot.map((nosto) => {
          return (
            <Paper
              key={nosto.id}
              sx={{
                ...LINK_PAPER_SX,
                paddingX: 2,
                paddingY: 2.5,
                backgroundColor: nosto.color ? ophColors[nosto.color] : DEFAULT_COLOR,
                color: colors.white,
              }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  paddingBottom: 1,
                  borderBottom: `1px solid ${colors.white}`,
                }}>
                {nosto.kuvaUrl && <Avatar src={nosto.kuvaUrl} alt="" />}
                <NostoHeading
                  size="medium"
                  to={nosto.linkit?.[0]?.href}
                  title={nosto.linkit?.[0]?.title}
                  otsikko={nosto.otsikko}
                />
                <MaterialIcon
                  icon="chevron_right"
                  aria-hidden
                  sx={{ marginLeft: 'auto', flexShrink: 0 }}
                />
              </Box>
              {nosto.teksti && (
                <OphTypography variant="body1" sx={{ color: 'inherit' }}>
                  {nosto.teksti}
                </OphTypography>
              )}
            </Paper>
          );
        })}
      </Box>
    </LandingpageSection>
  ) : null;
