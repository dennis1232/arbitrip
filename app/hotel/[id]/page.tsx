import { getHotelById, getHotels } from "@/data/hotels";
import { notFound } from "next/navigation";
import Hotel from "@/app/components/hotel/Hotel";

export async function generateStaticParams() {
  return getHotels().map((h) => ({ id: h.property_id }));
}

export default async function HotelPage({
  params,
}: {
  params: { id: string };
}) {
  const hotel = getHotelById(params.id);
  if (!hotel) notFound();
  return <Hotel hotel={hotel} />;
}
