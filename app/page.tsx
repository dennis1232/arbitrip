import { getHotels } from "@/data/hotels";
import HotelList from "@/app/components/hotel/HotelList";

export default function Home() {
  const hotels = getHotels();
  return <HotelList hotels={hotels} />;
}
