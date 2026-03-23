"use client";

import { useTranslation } from "@/lib/context/TranslationContext";
import type { Hotel } from "@/data/hotels";
import Box from "@mui/material/Box";
import TabSection from "./TabSection";

export default function ContentTab({ hotel }: { hotel: Hotel }) {
  const { t } = useTranslation();
  const d = hotel.descriptions;

  return (
    <Box>
      <TabSection
        title={t("Location")}
        content={d?.location ? t(d.location) : undefined}
      />
      <TabSection
        title={t("Rooms")}
        content={d?.rooms ? t(d.rooms) : undefined}
      />
      <TabSection
        title={t("Dining")}
        content={d?.dining ? t(d.dining) : undefined}
      />
      <TabSection
        title={t("Attractions")}
        content={d?.attractions ? t(d.attractions) : undefined}
      />
      <TabSection
        title={t("Check-in Instructions")}
        content={
          hotel.checkin.instructions ? t(hotel.checkin.instructions) : undefined
        }
      />
      <TabSection
        title={t("Special Instructions")}
        content={
          hotel.checkin.special_instructions
            ? t(hotel.checkin.special_instructions)
            : undefined
        }
      />
      <TabSection
        title={t("Optional Fees")}
        content={hotel.fees?.optional ? t(hotel.fees.optional) : undefined}
      />
    </Box>
  );
}
