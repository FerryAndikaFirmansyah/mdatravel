export type UmrahPackage = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  duration: number;
  hotelStar: number;
  flightClass: "economy" | "premium" | "business";
  distanceToHaram: "far" | "near" | "very-near";
  roomType: "quad" | "triple" | "double" | "suite";
  highlights: string[];
};

export const umrahPackages: UmrahPackage[] = [
  {
    id: "hemat",
    name: "Paket Hemat",
    price: 25_000_000,
    priceLabel: "25.000.000",
    duration: 9,
    hotelStar: 3,
    flightClass: "economy",
    distanceToHaram: "far",
    roomType: "quad",
    highlights: ["Hotel bintang 3", "Ekonomi PP", "Catering", "Bimbingan manasik"],
  },
  {
    id: "premium",
    name: "Paket Premium",
    price: 35_000_000,
    priceLabel: "35.000.000",
    duration: 12,
    hotelStar: 5,
    flightClass: "premium",
    distanceToHaram: "near",
    roomType: "triple",
    highlights: ["Hotel bintang 5", "Direct flight", "Buffet hotel", "City tour"],
  },
  {
    id: "vip",
    name: "Paket VIP",
    price: 55_000_000,
    priceLabel: "55.000.000",
    duration: 14,
    hotelStar: 5,
    flightClass: "business",
    distanceToHaram: "very-near",
    roomType: "double",
    highlights: ["Suite view Ka'bah", "Business class", "All inclusive premium", "Ustadz private"],
  },
];
