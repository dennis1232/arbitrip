import { getHotels } from "@/data/hotels";

export async function GET() {
  const hotels = getHotels().map((h) => ({
    property_id: h.property_id,
    name: h.name,
    address: h.address,
    location: h.location,
    checkin: h.checkin,
    checkout: h.checkout,
    fees: h.fees,
    policies: h.policies,
    amenities: h.amenities,
    ratings: h.ratings,
    images: h.images,
  }));
  return Response.json(hotels);
}
