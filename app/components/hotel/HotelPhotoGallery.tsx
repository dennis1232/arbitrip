import Image from "next/image";
import Box from "@mui/material/Box";
import type { Hotel } from "@/data/hotels";

type Props = {
  hotel: Hotel;
};

export default function HotelPhotoGallery({ hotel }: Props) {
  const allImages =
    hotel.images?.filter((img) => img.links?.["350px"]?.href) ?? [];
  const heroImage =
    allImages.find((img) => img.hero_image)?.links?.["350px"]?.href ??
    allImages[0]?.links?.["350px"]?.href;
  const galleryImages = allImages
    .filter((img) => img.links?.["350px"]?.href !== heroImage)
    .slice(0, 4);

  if (!heroImage && galleryImages.length === 0) return null;

  return (
    <Box
      sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: galleryImages.length > 0 ? "58% 1fr 1fr" : "1fr",
        gridTemplateRows: "175px 175px",
        gap: "6px",
        mb: 3,
        borderRadius: 2,
        overflow: "hidden",
        height: 356,
      }}
    >
      <Box
        sx={{
          gridRow: "1 / 3",
          position: "relative",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {heroImage ? (
          <Image
            src={heroImage}
            alt={hotel.name}
            fill
            priority
            style={{ objectFit: "cover" }}
          />
        ) : (
          <Box sx={{ bgcolor: "grey.200", height: "100%" }} />
        )}
      </Box>

      {galleryImages.map((img, i) => (
        <Box
          key={i}
          sx={{ position: "relative", minHeight: 0, overflow: "hidden" }}
        >
          <Image
            src={img.links!["350px"]!.href}
            alt={img.caption ?? hotel.name}
            fill
            style={{ objectFit: "cover" }}
          />
        </Box>
      ))}
    </Box>
  );
}
