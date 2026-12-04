import { OphTypography } from '@opetushallitus/oph-design-system';
import { styled } from '#/src/theme';

export const PageSectionHeading = styled(OphTypography)(({ theme }) => ({
  ...theme.typography.h2,
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(3),
  },
}));
