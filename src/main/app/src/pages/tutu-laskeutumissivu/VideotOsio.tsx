import { Box } from '@mui/material';

import { Nostot } from '../common/NostoOsio';
import { SivuSection } from '../common/SivuSection';
import { SivuOsio } from '../common/types';

export const VideotOsio = ({ osio }: { osio: SivuOsio }) => (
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
