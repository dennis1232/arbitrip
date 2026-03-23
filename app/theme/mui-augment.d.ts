export interface BrandPalette {
  primary: string;
  secondary: string;
  secondaryDark: string;
  gold: string;
  greenHeadline: string;
  surfaceTint: string;
  progressTrack: string;
  scoreBadgeLow: string;
  borderSubtle: string;
  chipOutline: string;
  onPrimary: {
    subtle: string;
    separator: string;
    emphasis: string;
    faint: string;
    meta: string;
  };
  headerNav: {
    activeBg: string;
    hoverBg: string;
  };
  shadowCardHover: string;
}

declare module "@mui/material/styles" {
  interface Palette {
    brand: BrandPalette;
  }
  interface PaletteOptions {
    brand?: Partial<BrandPalette>;
  }
}
