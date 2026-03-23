import type { BrandPalette } from "./mui-augment";

/** Single source for Arbitrip / booking-style colors. Used by `appTheme` and components (incl. server components). */
export const brand: BrandPalette = {
  primary: "#003580",
  secondary: "#0071c2",
  secondaryDark: "#00487a",
  gold: "#ffd700",
  greenHeadline: "#008009",
  surfaceTint: "#ebf3ff",
  progressTrack: "#e8f0fe",
  scoreBadgeLow: "#595959",
  borderSubtle: "#e0e0e0",
  chipOutline: "#bdbdbd",
  onPrimary: {
    subtle: "#ffffffbf",
    separator: "#ffffff80",
    emphasis: "#ffffffd9",
    faint: "#ffffff4d",
    meta: "#ffffffb3",
  },
  headerNav: {
    activeBg: "#ffffff33",
    hoverBg: "#ffffff26",
  },
  shadowCardHover: "#00000026",
};
