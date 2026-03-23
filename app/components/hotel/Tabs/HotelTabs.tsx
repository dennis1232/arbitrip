"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/context/TranslationContext";
import type { Hotel } from "@/data/hotels";
import ContentTab from "./Content";
import AmenitiesTab from "./Amenities";
import PoliciesTab from "./Policies";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import InfoIcon from "@mui/icons-material/Info";
import SpaIcon from "@mui/icons-material/Spa";
import GavelIcon from "@mui/icons-material/Gavel";

type Tab = "content" | "amenities" | "policies";

const TABS: { key: Tab; label: string; icon: React.ReactElement }[] = [
  { key: "content", label: "Content", icon: <InfoIcon fontSize="small" /> },
  { key: "amenities", label: "Amenities", icon: <SpaIcon fontSize="small" /> },
  {
    key: "policies",
    label: "Hotel Policies",
    icon: <GavelIcon fontSize="small" />,
  },
];

export default function HotelTabs({ hotel }: { hotel: Hotel }) {
  const { locale, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<Tab>("content");
  const isRtl = locale === "he";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <Tabs
        value={activeTab}
        onChange={(_, v) => setActiveTab(v)}
        sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}
        textColor="primary"
        indicatorColor="primary"
      >
        {TABS.map(({ key, label, icon }) => (
          <Tab
            key={key}
            value={key}
            label={t(label)}
            icon={icon}
            iconPosition="start"
            sx={{
              minHeight: 48,
              textTransform: "none",
              fontWeight: activeTab === key ? 700 : 400,
            }}
          />
        ))}
      </Tabs>

<Box sx={{ pt: 1 }}>
        {activeTab === "content" && <ContentTab hotel={hotel} />}
        {activeTab === "amenities" && <AmenitiesTab hotel={hotel} />}
        {activeTab === "policies" && <PoliciesTab hotel={hotel} />}
      </Box>
    </div>
  );
}
