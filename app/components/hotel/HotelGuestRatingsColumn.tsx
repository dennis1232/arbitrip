import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import LinearProgress from "@mui/material/LinearProgress";
import type { Hotel } from "@/data/hotels";
import { brand } from "@/app/theme/brand";

type GuestRating = NonNullable<Hotel["ratings"]>["guest"];

type Props = { guestRating: NonNullable<GuestRating> };

export default function HotelGuestRatingsColumn({ guestRating }: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: `1px solid ${brand.borderSubtle}`,
        borderRadius: 2,
        p: 2.5,
        position: "sticky",
        top: 72,
      }}
    >
      <Typography variant="subtitle1" fontWeight={700} gutterBottom>
        Guest ratings
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          mb: 2,
        }}
      >
        <Box
          sx={{
            bgcolor: brand.primary,
            color: "white",
            borderRadius: "6px 6px 6px 0",
            px: 1.5,
            py: 1,
            minWidth: 48,
            textAlign: "center",
          }}
        >
          <Typography fontWeight={800} fontSize={22} lineHeight={1}>
            {guestRating.overall}
          </Typography>
        </Box>
        <Box>
          <Typography fontWeight={700} fontSize={15}>
            {parseFloat(guestRating.overall) >= 9
              ? "Excellent"
              : parseFloat(guestRating.overall) >= 8
                ? "Very good"
                : parseFloat(guestRating.overall) >= 7
                  ? "Good"
                  : "Pleasant"}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {guestRating.count.toLocaleString()} reviews
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {[
        { label: "Cleanliness", value: guestRating.cleanliness },
        { label: "Service", value: guestRating.service },
        { label: "Comfort", value: guestRating.comfort },
        { label: "Condition", value: guestRating.condition },
      ].map(({ label, value }) => (
        <Box key={label} sx={{ mb: 1.5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 0.5,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {value}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={(parseFloat(value) / 10) * 100}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: brand.progressTrack,
              "& .MuiLinearProgress-bar": { bgcolor: brand.primary },
            }}
          />
        </Box>
      ))}
    </Paper>
  );
}
