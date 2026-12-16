import { createTheme, ThemeProvider } from '@mui/material/styles';
import { OphLanguage } from '@opetushallitus/oph-design-system';
import { useOphTheme } from '@opetushallitus/oph-design-system/theme';

import { SmartLink } from '#/src/components/common/SmartLink';
import { theme as konfoTheme } from '#/src/theme';
import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';

// oph-design-systemin typografian mobiilityylit on määritelty MUI:n oletus-sm-breakpointilla (600px).
// Ne poistetaan, jotta tekstit vaihtuvat mobiilikokoon Konfon breakpointeissa.
const ODS_MOBILE = createTheme().breakpoints.down('sm');

const textStyle = ({
  fontSize,
  mobileFontSize,
  lineHeight,
  fontWeight,
  letterSpacing,
}: {
  fontSize: number;
  mobileFontSize: number;
  lineHeight: number;
  fontWeight: number;
  letterSpacing?: string;
}) => ({
  fontSize: `${fontSize}px`,
  lineHeight,
  fontWeight,
  letterSpacing,
  [ODS_MOBILE]: undefined,
  [konfoTheme.breakpoints.down('sm')]: {
    fontSize: `${mobileFontSize}px`,
  },
});

// Uusien laskeutumissivujen tekstityylit. Hero-otsikot ja ingressi vaihtuvat mobiilikokoon jo md-breakpointissa.
const typography = {
  // Etusivun hero-otsikko
  h1Frontpage: textStyle({
    fontSize: 64,
    mobileFontSize: 36,
    lineHeight: 1.1,
    fontWeight: 700,
    letterSpacing: '-1px',
  }),
  // Alasivujen yksirivinen hero-otsikko
  h1: textStyle({
    fontSize: 48,
    mobileFontSize: 28,
    lineHeight: 1.1,
    fontWeight: 700,
    letterSpacing: '-1px',
  }),
  h2: textStyle({ fontSize: 32, mobileFontSize: 24, lineHeight: 1.2, fontWeight: 400 }),
  // Vain alasivuilla, ei etusivulla
  h3: textStyle({ fontSize: 20, mobileFontSize: 18, lineHeight: 1.2, fontWeight: 600 }),
  ingress: textStyle({
    fontSize: 22,
    mobileFontSize: 18,
    lineHeight: 1.4,
    fontWeight: 400,
  }),
  cardHeadingMedium: textStyle({
    fontSize: 20,
    mobileFontSize: 20,
    lineHeight: 1.3,
    fontWeight: 400,
  }),
  cardHeadingSmall: textStyle({
    fontSize: 18,
    mobileFontSize: 18,
    lineHeight: 1.3,
    fontWeight: 400,
  }),
  body1: textStyle({
    fontSize: 16,
    mobileFontSize: 16,
    lineHeight: 1.4,
    fontWeight: 400,
  }),
  body2: textStyle({
    fontSize: 14,
    mobileFontSize: 14,
    lineHeight: 1.4,
    fontWeight: 400,
  }),
};

// Vaihtaa lapsielementtien (esim. sivupohjan sisältöineen ja footereineen) teemaksi
// oph-design-systemin teeman. Header (App.tsx) on tämän ulkopuolella, joten se säilyttää Konfon
// teeman. Sivuvalikko (SideMenu) käärii itsensä tähän erikseen.
// Käytetään ThemeProvideria OphThemeProviderin sijaan, koska jälkimmäinen lisää globaalin CssBaselinen.
export const OphThemeRoute = ({ children }: { children: React.ReactNode }) => {
  const language = useTranslation().i18n.language;
  const options = useMemo(
    () => ({
      variant: 'opintopolku' as const,
      lang: language as OphLanguage,
      overrides: {
        // Konfon omat teemakentät (mui.d.ts), joita yhteiset komponentit odottavat
        headerHeight: konfoTheme.headerHeight,
        breakpoints: { values: konfoTheme.breakpoints.values },
        palette: { inverted: konfoTheme.palette.inverted },
        typography,
        // Linkit SmartLinkin kautta kuten Konfon teemassa: react-routerin navigointi ja kielietuliite
        components: {
          MuiLink: { defaultProps: { component: SmartLink } },
          MuiButtonBase: { defaultProps: { LinkComponent: SmartLink } },
        },
      },
    }),
    [language]
  );

  const ophTheme = useOphTheme(options);

  return <ThemeProvider theme={ophTheme}>{children}</ThemeProvider>;
};
