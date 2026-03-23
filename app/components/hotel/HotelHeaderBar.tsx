import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import MuiLink from "@mui/material/Link";
import Rating from "@mui/material/Rating";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MapIcon from "@mui/icons-material/Map";
import type { Hotel } from "@/data/hotels";
import { brand } from "@/app/theme/brand";

type Props = {
  hotel: Hotel;
  propertyRating: number | null;
};

export default function HotelHeaderBar({ hotel, propertyRating }: Props) {
  return (
    <Box sx={{ bgcolor: brand.primary, py: 2.5 }}>
      <Container maxWidth="lg">
        <Breadcrumbs
          sx={{
            mb: 1,
            "& .MuiBreadcrumbs-separator": {
              color: brand.onPrimary.separator,
            },
          }}
        >
          <MuiLink
            component={Link}
            href="/"
            underline="hover"
            sx={{ color: brand.onPrimary.subtle, fontSize: 13 }}
          >
            Hotels
          </MuiLink>
          <MuiLink
            component={Link}
            href="/map"
            underline="hover"
            sx={{
              color: brand.onPrimary.subtle,
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <MapIcon sx={{ fontSize: 13 }} /> Map
          </MuiLink>
          <Typography sx={{ color: "white", fontSize: 13 }}>{hotel.name}</Typography>
        </Breadcrumbs>

        {hotel.descriptions?.headline && (
          <Typography
            sx={{ color: brand.gold, fontSize: 13, fontWeight: 600, mb: 0.5 }}
          >
            {hotel.descriptions.headline}
          </Typography>
        )}

        <Typography
          variant="h4"
          fontWeight={800}
          sx={{ color: "white", mb: 0.75 }}
        >
          {hotel.name}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          {propertyRating !== null && (
            <Rating
              value={propertyRating}
              max={5}
              size="small"
              readOnly
              precision={0.5}
              sx={{
                "& .MuiRating-iconFilled": { color: brand.gold },
                "& .MuiRating-iconEmpty": { color: brand.onPrimary.faint },
              }}
            />
          )}
          {hotel.category && (
            <Typography sx={{ color: brand.onPrimary.emphasis, fontSize: 13 }}>
              · {hotel.category.name}
            </Typography>
          )}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <LocationOnIcon
              sx={{ fontSize: 14, color: brand.onPrimary.subtle }}
            />
            <Typography sx={{ color: brand.onPrimary.emphasis, fontSize: 13 }}>
              {hotel.address.line_1 && `${hotel.address.line_1}, `}
              {hotel.address.city}
              {hotel.address.state_province_name
                ? `, ${hotel.address.state_province_name}`
                : ""}
              {` · ${hotel.address.country_code}`}
              {hotel.address.postal_code ? ` ${hotel.address.postal_code}` : ""}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
