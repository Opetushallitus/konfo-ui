import { Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { LandingpageSection } from '../common/LandingpageSection';
import { NostoHeading } from '../common/NostoHeading';
import { LINK_PAPER_SX } from '../common/utils';
import { SivuOsio } from '../common/types';

export const KirjautuneenPalvelut = ({ osio }: { osio: SivuOsio }) =>
  osio.nostot.length > 0 ? (
    <LandingpageSection otsikko={osio.otsikko}>
      {/* Laatikot allekkain, väli samoin kuin muissa etusivun osioissa */}
      <Box sx={{ display: 'grid', gap: 4 }}>
        {osio.nostot.map((nosto) => (
          <Paper
            key={nosto.id}
            sx={{
              ...LINK_PAPER_SX,
              color: ophColors.grey900,
              borderTop: `4px solid ${ophColors.green2}`,
              padding: 4,
              alignItems: 'center',
              textAlign: 'center',
            }}>
            <Box component="img" src={nosto.kuvaUrl} alt="" sx={{ height: '38px' }} />
            <NostoHeading
              size="medium"
              color={ophColors.green2}
              to={nosto.linkit?.[0]?.href}
              title={nosto.linkit?.[0]?.title}
              otsikko={nosto.otsikko}
            />
            <OphTypography sx={{ color: 'inherit' }}>{nosto.teksti}</OphTypography>
          </Paper>
        ))}
      </Box>
    </LandingpageSection>
  ) : null;
