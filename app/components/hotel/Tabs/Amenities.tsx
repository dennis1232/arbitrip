"use client";

import { useTranslation } from "@/lib/context/TranslationContext";
import type { Hotel } from "@/data/hotels";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function Amenities({ hotel }: { hotel: Hotel }) {
  const { t } = useTranslation();
  const amenities = Object.values(hotel.amenities);

  if (amenities.length === 0) {
    return (
      <Typography color="text.secondary">
        {t("No amenities listed.")}
      </Typography>
    );
  }

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {t("{count} amenities available", {
          count: amenities.length.toString(),
        })}
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {amenities.map((amenity) => (
          <Chip
            key={amenity.id}
            icon={<CheckCircleOutlineIcon />}
            label={t(amenity.name)}
            variant="outlined"
            size="small"
            color="primary"
            sx={{ fontSize: 13 }}
          />
        ))}
      </Box>
    </Box>
  );
}
