import Link from "next/link";
import type { Hotel } from "@/data/hotels";
import { brand } from "@/app/theme/brand";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function getGuestLabel(score: number): string {
  if (score >= 9.5) return "Exceptional";
  if (score >= 9.0) return "Wonderful";
  if (score >= 8.5) return "Fabulous";
  if (score >= 8.0) return "Very good";
  if (score >= 7.5) return "Good";
  if (score >= 7.0) return "Pleasant";
  return "Review score";
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  const heroImage =
    hotel.images?.find((img) => img.hero_image)?.links?.["350px"]?.href ??
    hotel.images?.find((img) => img.links?.["350px"]?.href)?.links?.["350px"]?.href;

  const propertyRating = hotel.ratings?.property?.rating
    ? parseFloat(hotel.ratings.property.rating)
    : null;
  const guestRating = hotel.ratings?.guest;
  const guestScore = guestRating?.overall ? parseFloat(guestRating.overall) : null;

  const topAmenities = Object.values(hotel.amenities).slice(0, 5);
  const extraCount = Object.values(hotel.amenities).length - topAmenities.length;

  return (
    <Paper
      elevation={0}
      sx={{
        border: `1px solid ${brand.borderSubtle}`,
        borderRadius: 2,
        overflow: "hidden",
        display: "flex",
        mb: 2,
        transition: "box-shadow 0.2s",
        "&:hover": { boxShadow: `0 2px 12px ${brand.shadowCardHover}` },
      }}
    >
      {/* Thumbnail */}
      <Box sx={{ width: { xs: 120, sm: 220 }, flexShrink: 0 }}>
        {heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroImage}
            alt={hotel.name}
            style={{ width: "100%", height: "100%", minHeight: 180, objectFit: "cover", display: "block" }}
          />
        ) : (
          <Box sx={{ width: "100%", minHeight: 180, bgcolor: "grey.200" }} />
        )}
      </Box>

      {/* Info */}
      <Box sx={{ flex: 1, p: 2, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, alignItems: "flex-start" }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              component={Link}
              href={`/hotel/${hotel.property_id}`}
              variant="h6"
              fontWeight={700}
              sx={{
                color: brand.primary,
                textDecoration: "none",
                fontSize: { xs: "0.95rem", sm: "1.05rem" },
                "&:hover": { textDecoration: "underline" },
                display: "block",
              }}
            >
              {hotel.name}
            </Typography>

            {(propertyRating !== null || hotel.category) && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 0.25 }}>
                {propertyRating !== null && (
                  <Rating value={propertyRating} max={5} size="small" readOnly precision={0.5} />
                )}
                {hotel.category && (
                  <Typography variant="caption" color="text.secondary">{hotel.category.name}</Typography>
                )}
              </Box>
            )}

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
              <LocationOnIcon sx={{ fontSize: 13, color: brand.secondary }} />
              <Typography variant="caption" color="text.secondary">
                {hotel.address.city}
                {hotel.address.state_province_name ? `, ${hotel.address.state_province_name}` : ""}
                {` · ${hotel.address.country_code}`}
              </Typography>
            </Box>

            {hotel.descriptions?.headline && (
              <Typography variant="caption" sx={{ mt: 0.75, color: brand.greenHeadline, fontWeight: 600, display: "block" }}>
                {hotel.descriptions.headline}
              </Typography>
            )}
          </Box>

          {/* Guest score */}
          {guestScore !== null && guestRating && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
              <Box sx={{ textAlign: "right" }}>
                <Typography variant="body2" fontWeight={700} lineHeight={1.2}>
                  {getGuestLabel(guestScore)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {guestRating.count.toLocaleString()} reviews
                </Typography>
              </Box>
              <Box
                sx={{
                  bgcolor:
                    guestScore >= 8
                      ? brand.primary
                      : guestScore >= 7
                        ? brand.secondary
                        : brand.scoreBadgeLow,
                  color: "white",
                  borderRadius: "6px 6px 6px 0",
                  px: 1.25,
                  py: 0.75,
                  minWidth: 42,
                  textAlign: "center",
                }}
              >
                <Typography fontWeight={800} fontSize={18} lineHeight={1}>
                  {guestScore.toFixed(1)}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>

        {/* Amenities + button */}
        <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", mt: "auto", pt: 1.5, gap: 1 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {topAmenities.map((a) => (
              <Chip
                key={a.id}
                label={a.name}
                size="small"
                variant="outlined"
                sx={{ fontSize: 11, height: 22, borderColor: brand.chipOutline, color: "text.secondary" }}
              />
            ))}
            {extraCount > 0 && (
              <Chip
                label={`+${extraCount} more`}
                size="small"
                sx={{
                  fontSize: 11,
                  height: 22,
                  bgcolor: brand.surfaceTint,
                  color: brand.primary,
                  border: "none",
                }}
              />
            )}
          </Box>

          <Button
            component={Link}
            href={`/hotel/${hotel.property_id}`}
            variant="contained"
            color="secondary"
            size="small"
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderRadius: 1.5,
              px: 2,
              flexShrink: 0,
            }}
          >
            See availability
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export default function HotelList({ hotels }: { hotels: Hotel[] }) {
  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <Box sx={{ bgcolor: brand.primary, py: 2.5, px: 2 }}>
        <Container maxWidth="md">
          <Typography variant="h5" color="white" fontWeight={700}>Hotels</Typography>
          <Typography variant="body2" sx={{ color: brand.onPrimary.meta, mt: 0.5 }}>
            {hotels.length} properties
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 3 }}>
        {hotels.map((hotel) => (
          <HotelCard key={hotel.property_id} hotel={hotel} />
        ))}
      </Container>
    </Box>
  );
}
