import { PaletteColorOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    headerHeight: number;
  }

  // allow configuration using `createTheme`
  interface ThemeOptions {
    headerHeight?: number;
  }

  interface CustomPalette {
    inverted: PaletteColor;
  }

  interface CustomPaletteOptions {
    inverted: PaletteColorOptions;
  }

  interface Palette extends CustomPalette {}
  interface PaletteOptions extends CustomPaletteOptions {}

  // Uusien laskeutumissivujen typografiavariantit, jotka määritellään vain WithOphTheme-komponentissa.
  // OphTypographyn variant-prop ei hyväksy näitä, joten niitä käytetään sx={{ typography: 'ingress' }}.
  interface CustomTypographyVariants {
    h1Frontpage: React.CSSProperties;
    ingress: React.CSSProperties;
    cardHeadingMedium: React.CSSProperties;
    cardHeadingSmall: React.CSSProperties;
  }

  interface TypographyVariants extends CustomTypographyVariants {}
  interface TypographyVariantsOptions extends Partial<CustomTypographyVariants> {}
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    inverted: true;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    h6: true;
    overline: true;
  }
}
