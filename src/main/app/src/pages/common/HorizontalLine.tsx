import { styled } from '#/src/theme';
import { ophColors } from '@opetushallitus/oph-design-system';

export const HorizontalLine = styled('hr')(({ theme }) => ({
  border: 'none',
  width: '65px',
  height: '3px',
  backgroundColor: ophColors.green2,
  margin: theme.spacing(3, 0),
  [theme.breakpoints.down('sm')]: {
    height: '2px',
  },
}));
