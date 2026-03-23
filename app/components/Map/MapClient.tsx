"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import type { Hotel } from "@/data/hotels";
import { ensureLeafletDefaultIcon } from "@/lib/leaflet-default-icon";

export type HotelMapPin = Pick<
  Hotel,
  "property_id" | "name" | "address" | "location"
>;

type Props = { hotels: HotelMapPin[] };

export default function MapClient({ hotels }: Props) {
  ensureLeafletDefaultIcon();

  if (hotels.length === 0) {
    return <p style={{ padding: "1rem" }}>No hotels to show.</p>;
  }

  const center: [number, number] = [
    hotels[0].location.coordinates.latitude,
    hotels[0].location.coordinates.longitude,
  ];

  return (
    <MapContainer
      center={center}
      zoom={5}
      style={{ height: "calc(100vh - 90px)", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {hotels.map((hotel) => (
        <Marker
          key={hotel.property_id}
          position={[
            hotel.location.coordinates.latitude,
            hotel.location.coordinates.longitude,
          ]}
        >
          <Popup>
            <strong>{hotel.name}</strong>
            <br />
            {hotel.address.city}, {hotel.address.country_code}
            <br />
            <Link href={`/hotel/${hotel.property_id}`}>View hotel →</Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
