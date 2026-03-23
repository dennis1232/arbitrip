import fs from "fs";
import path from "path";

const JSONL_PATH =
  process.env.JSONL_PATH ||
  path.join(process.cwd(), "expedia_smallsample.jsonl");

export interface Hotel {
  property_id: string;
  name: string;
  phone?: string;
  category?: { id: string; name: string };
  address: {
    line_1: string;
    line_2?: string;
    city: string;
    state_province_name?: string;
    postal_code?: string;
    country_code: string;
  };
  location: {
    coordinates: { latitude: number; longitude: number };
  };
  checkin: {
    begin_time?: string;
    end_time?: string;
    instructions?: string;
    special_instructions?: string;
  };
  checkout: { time?: string };
  fees: { optional?: string };
  policies?: { know_before_you_go?: string };
  attributes?: {
    pets?: Record<string, { id: string; name: string }>;
    general?: Record<string, { id: string; name: string }>;
  };
  amenities: Record<string, { id: string; name: string }>;
  ratings?: {
    property?: { rating: string; type: string };
    guest?: {
      count: number;
      overall: string;
      cleanliness: string;
      service: string;
      comfort: string;
      condition: string;
    };
  };
  descriptions?: {
    headline?: string;
    location?: string;
    rooms?: string;
    dining?: string;
    attractions?: string;
    business_amenities?: string;
  };
  statistics?: Record<string, { id: string; name: string; value: string }>;
  spoken_languages?: Record<string, { id: string; name: string }>;
  images?: Array<{
    hero_image?: boolean;
    links?: { "350px"?: { href: string } };
    caption?: string;
  }>;
}

let _hotels: Hotel[] | null = null;

export function getHotels(): Hotel[] {
  if (_hotels) return _hotels;
  const raw = fs.readFileSync(JSONL_PATH, "utf-8");
  _hotels = raw
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Hotel);
  return _hotels;
}

export function getHotelById(id: string): Hotel | undefined {
  return getHotels().find((h) => h.property_id === id);
}
