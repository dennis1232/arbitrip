"use client";

import { useTranslation } from "@/lib/context/TranslationContext";
import type { Hotel } from "@/data/hotels";
import TabSection from "./TabSection";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";

export default function Policies({ hotel }: { hotel: Hotel }) {
  const { t } = useTranslation();

  const knowBeforeYouGo = hotel.policies?.know_before_you_go;
  const allAttributes = [
    ...Object.values(hotel.attributes?.pets ?? {}),
    ...Object.values(hotel.attributes?.general ?? {}),
  ];

  if (!knowBeforeYouGo && allAttributes.length === 0) {
    return <Typography color="text.secondary" variant="body2">{t("No policies available.")}</Typography>;
  }

  return (
    <Box>
      <TabSection
        title={t("Know Before You Go")}
        content={knowBeforeYouGo ? t(knowBeforeYouGo) : undefined}
      />

      {allAttributes.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            {t("Property Rules")}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
            {allAttributes.map((attr) => (
              <Chip
                key={attr.id}
                label={t(attr.name)}
                variant="outlined"
                size="small"
                sx={{ fontSize: 13 }}
              />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
