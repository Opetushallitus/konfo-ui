import { Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { SivuSection } from '../common/SivuSection';
import { NostoHeading } from '../common/NostoHeading';
import { LINK_PAPER_SX } from '../common/utils';
import { SivuOsio } from '../common/types';

export const KirjautuneenPalvelut = ({ osio }: { osio: SivuOsio }) => (
  <SivuSection osio={osio}>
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
          fontSize="20px"
          color={ophColors.green2}
          to={nosto.linkit?.[0]?.href}
          otsikko={nosto.otsikko}
        />
        <OphTypography sx={{ color: 'inherit' }}>{nosto.teksti}</OphTypography>
      </Paper>
    ))}
  </SivuSection>
);
