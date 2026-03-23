"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation, LOCALES, LOCALE_LABELS } from "@/lib/context/TranslationContext";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import HotelIcon from "@mui/icons-material/Hotel";
import MapIcon from "@mui/icons-material/Map";
import Typography from "@mui/material/Typography";
import { brand } from "@/app/theme/brand";

export default function Header() {
  const { locale, setLocale } = useTranslation();
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Hotels", icon: <HotelIcon fontSize="small" /> },
    { href: "/map", label: "Map", icon: <MapIcon fontSize="small" /> },
  ];

  return (
    <AppBar position="sticky" elevation={2} sx={{ bgcolor: brand.primary }}>
      <Toolbar sx={{ justifyContent: "space-between", minHeight: 56 }}>
        <Box sx={{ display: "flex", gap: 0.5 }}>
          {navLinks.map(({ href, label, icon }) => (
            <Button
              key={href}
              component={Link}
              href={href}
              startIcon={icon}
              variant={pathname === href ? "contained" : "text"}
              size="small"
              disableElevation
              sx={{
                fontWeight: pathname === href ? 700 : 400,
                borderRadius: 2,
                color: "white",
                bgcolor: pathname === href ? brand.headerNav.activeBg : "transparent",
                "&:hover": { bgcolor: brand.headerNav.hoverBg },
              }}
            >
              {label}
            </Button>
          ))}
        </Box>

        <Box sx={{ display: "flex", gap: 0.5 }}>
          {LOCALES.map((loc) => (
            <Button
              key={loc}
              onClick={() => setLocale(loc)}
              variant={locale === loc ? "contained" : "outlined"}
              size="small"
              disableElevation
              sx={{
                minWidth: 48,
                fontWeight: locale === loc ? 700 : 400,
                borderRadius: 2,
                color: locale === loc ? brand.primary : "white",
                bgcolor: locale === loc ? "white" : "transparent",
                borderColor: brand.onPrimary.separator,
                "&:hover": {
                  bgcolor: locale === loc ? "white" : brand.headerNav.hoverBg,
                  borderColor: "white",
                },
              }}
            >
              <Typography variant="caption" fontWeight="inherit">
                {LOCALE_LABELS[loc]}
              </Typography>
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
