import Paper from "@mui/material/Paper";
import HotelTabs from "./Tabs/HotelTabs";
import type { Hotel } from "@/data/hotels";
import { brand } from "@/app/theme/brand";

type Props = { hotel: Hotel };

export default function HotelTabsCard({ hotel }: Props) {
  return (
    <Paper
      elevation={0}
      sx={{ border: `1px solid ${brand.borderSubtle}`, borderRadius: 2, p: 3 }}
    >
      <HotelTabs hotel={hotel} />
    </Paper>
  );
}
