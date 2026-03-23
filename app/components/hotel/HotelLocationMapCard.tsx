"use client";

import dynamic from "next/dynamic";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { Hotel } from "@/data/hotels";
import { brand } from "@/app/theme/brand";

const HotelMap = dynamic(() => import("./HotelMap"), { ssr: false });

type Props = { hotel: Hotel };

export default function HotelLocationMapCard({ hotel }: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: `1px solid ${brand.borderSubtle}`,
        borderRadius: 2,
        overflow: "hidden",
        mb: 2,
      }}
    >
      <Box sx={{ px: 2.5, pt: 2, pb: 1 }}>
        <Typography variant="subtitle2" fontWeight={700}>
          Location
        </Typography>
      </Box>
      <HotelMap
        lat={hotel.location.coordinates.latitude}
        lng={hotel.location.coordinates.longitude}
        name={hotel.name}
      />
    </Paper>
  );
}
