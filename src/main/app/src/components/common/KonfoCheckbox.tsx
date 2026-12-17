import { Checkbox } from '@mui/material';

import { styled } from '#/src/theme';

export const KonfoCheckbox = styled(Checkbox)({
  padding: '0 9px',
  // ODS-teeman valkoinen tausta (::before) olettaa padding: 0, joten huomioidaan padding
  '&::before': {
    left: '13px', // 9px padding + 4px
    width: 'calc(100% - 26px)',
  },
});
