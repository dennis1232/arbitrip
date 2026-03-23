import dynamic from "next/dynamic";
import Link from "next/link";
import { getHotels } from "@/data/hotels";
import { brand } from "@/app/theme/brand";

const MapClient = dynamic(() => import("../components/Map/MapClient"), {
  ssr: false,
});

export default function MapPage() {
  const hotels = getHotels().map((h) => ({
    property_id: h.property_id,
    name: h.name,
    address: h.address,
    location: h.location,
  }));

  return (
    <main>
      <div
        style={{
          padding: "1rem 1.5rem",
          borderBottom: `1px solid ${brand.borderSubtle}`,
        }}
      >
        <Link href="/" style={{ fontSize: 14 }}>
          ← Hotels
        </Link>
        <h1 style={{ margin: "0.5rem 0 0", fontSize: 22 }}>Hotel Map</h1>
      </div>
      <MapClient hotels={hotels} />
    </main>
  );
}
