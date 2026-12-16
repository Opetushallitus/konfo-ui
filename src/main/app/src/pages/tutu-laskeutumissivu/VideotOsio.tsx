import { Box } from '@mui/material';

import { EtusivuOsio } from '#/src/pages/opintopolku-etusivu/useOpintopolkuEtusivuData';
import { Nostot } from '../common/NostoOsio';
import { SivuSection } from '../common/SivuSection';

export const VideotOsio = ({ osio }: { osio: EtusivuOsio }) => (
  <SivuSection osio={osio}>
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(3, 1fr)',
        },
        gap: 4,
      }}>
      <Nostot osio={osio} />
    </Box>
  </SivuSection>
);
