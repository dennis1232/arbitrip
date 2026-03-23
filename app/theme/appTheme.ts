import { createTheme } from "@mui/material/styles";
import { brand } from "./brand";

export const appTheme = createTheme({
  palette: {
    primary: { main: brand.primary, contrastText: "#ffffff" },
    secondary: {
      main: brand.secondary,
      dark: brand.secondaryDark,
      contrastText: "#ffffff",
    },
    background: { default: "#f2f6fe" },
    brand,
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "system-ui, sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedSecondary: {
          textTransform: "none",
          fontWeight: 700,
          "&:hover": { backgroundColor: brand.secondaryDark },
        },
      },
    },
  },
});
