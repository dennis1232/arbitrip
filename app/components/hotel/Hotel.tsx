import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import type { Hotel as HotelModel } from "@/data/hotels";
import HotelHeaderBar from "./HotelHeaderBar";
import HotelPhotoGallery from "./HotelPhotoGallery";
import HotelLocationMapCard from "./HotelLocationMapCard";
import HotelTabsCard from "./HotelTabsCard";
import HotelGuestRatingsColumn from "./HotelGuestRatingsColumn";

type Props = { hotel: HotelModel };

export default function Hotel({ hotel }: Props) {
  const propertyRating = hotel.ratings?.property?.rating
    ? parseFloat(hotel.ratings.property.rating)
    : null;
  const guestRating = hotel.ratings?.guest;
  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <HotelHeaderBar hotel={hotel} propertyRating={propertyRating} />

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <HotelPhotoGallery hotel={hotel} />

        <HotelLocationMapCard hotel={hotel} />

        <Grid container spacing={3} alignItems="flex-start">
          <Grid size={{ xs: 12, md: guestRating ? 8 : 12 }}>
            <HotelTabsCard hotel={hotel} />
          </Grid>

          {guestRating && (
            <Grid size={{ xs: 12, md: 4 }}>
              <HotelGuestRatingsColumn guestRating={guestRating} />
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
