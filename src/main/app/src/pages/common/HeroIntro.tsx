import { Box } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';

import { styled } from '#/src/theme';
import { HorizontalLine } from './HorizontalLine';

// Rajataan, jotta teksti ei peitä koko hero-kuvaa
const Root = styled(Box)(({ theme }) => ({
  maxWidth: '75%',
  [theme.breakpoints.down('md')]: {
    maxWidth: '100%',
  },
  '& h1': {
    [theme.breakpoints.down('sm')]: {
      maxWidth: '60%',
    },
  },
}));

// Laskeutumissivun otsikko ja valinnainen ingressi
export const HeroIntro = ({
  otsikko,
  ingressi,
}: {
  otsikko: string;
  ingressi?: string;
}) => {
  return (
    <Root>
      <OphTypography variant="h1">{otsikko}</OphTypography>
      <HorizontalLine />
      {ingressi && (
        <OphTypography component="p" sx={{ typography: 'ingress', marginBottom: 2 }}>
          {ingressi}
        </OphTypography>
      )}
    </Root>
  );
};
