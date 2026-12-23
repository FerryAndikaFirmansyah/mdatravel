// src/data/packages.ts

export type ProgramType = "reguler" | "premium" | "vip" | "ramadhan";
export type FlightClass = "economy" | "premium" | "business";
export type DistanceToHaram = "far" | "near" | "very-near";
export type RoomType = "quad" | "triple" | "double" | "suite";
export type Airline =
  | "garuda"
  | "saudia"
  | "qatar"
  | "emirates"
  | "turkish";

export type DepartureCity =
  | "jakarta"
  | "surabaya"
  | "medan"
  | "makassar"
  | "solo";

export type Facility =
  | "direct-flight"
  | "kereta-cepat"
  | "city-tour"
  | "pembimbing-ibadah"
  | "makan-3x";

export type UmrahPackage = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  duration: number;
  durationLabel: string;
  hotelStar: 3 | 4 | 5;
  flightClass: FlightClass;
  distanceToHaram: DistanceToHaram;
  roomType: RoomType;
  programType: ProgramType;
  airline: Airline;
  facilities: Facility[];
  departureCity: DepartureCity;
  highlights: string[];
};

export const umrahPackages: UmrahPackage[] = [
  {
    id: "umrah-hemat",
    name: "Umrah Hemat",
    price: 30_000_000,
    priceLabel: "Rp28–32 juta",
    duration: 9,
    durationLabel: "9 Hari",
    hotelStar: 3,
    flightClass: "economy",
    distanceToHaram: "far",
    roomType: "quad",
    programType: "reguler",
    airline: "saudia",
    facilities: ["pembimbing-ibadah", "makan-3x"],
    departureCity: "jakarta",
    highlights: [
      "Pilihan paket ekonomis",
      "Akomodasi hotel bintang 3",
      "Fasilitas perjalanan dasar",
    ],
  },
  {
    id: "umrah-reguler",
    name: "Umrah Reguler",
    price: 34_000_000,
    priceLabel: "Rp32–36 juta",
    duration: 9,
    durationLabel: "9 Hari",
    hotelStar: 4,
    flightClass: "economy",
    distanceToHaram: "near",
    roomType: "quad",
    programType: "reguler",
    airline: "saudia",
    facilities: ["pembimbing-ibadah", "makan-3x"],
    departureCity: "jakarta",
    highlights: [
      "Akomodasi hotel bintang 4",
      "Fasilitas standar perjalanan",
      "Pendampingan ibadah",
    ],
  },
  {
    id: "umrah-reguler-plus",
    name: "Umrah Reguler Plus",
    price: 38_000_000,
    priceLabel: "Rp35–40 juta",
    duration: 12,
    durationLabel: "12 Hari",
    hotelStar: 4,
    flightClass: "economy",
    distanceToHaram: "near",
    roomType: "triple",
    programType: "reguler",
    airline: "saudia",
    facilities: ["pembimbing-ibadah", "makan-3x", "city-tour"],
    departureCity: "jakarta",
    highlights: [
      "Durasi perjalanan lebih panjang",
      "Akomodasi hotel bintang 4",
      "Tambahan program perjalanan",
    ],
  },
  {
    id: "umrah-comfort",
    name: "Umrah Comfort",
    price: 40_000_000,
    priceLabel: "Rp37–42 juta",
    duration: 9,
    durationLabel: "9 Hari",
    hotelStar: 4,
    flightClass: "premium",
    distanceToHaram: "near",
    roomType: "triple",
    programType: "premium",
    airline: "garuda",
    facilities: ["pembimbing-ibadah", "makan-3x", "direct-flight"],
    departureCity: "jakarta",
    highlights: [
      "Kenyamanan perjalanan lebih baik",
      "Akomodasi hotel bintang 4",
      "Fasilitas tambahan perjalanan",
    ],
  },
  {
    id: "umrah-comfort-plus",
    name: "Umrah Comfort Plus",
    price: 43_000_000,
    priceLabel: "Rp40–46 juta",
    duration: 12,
    durationLabel: "12 Hari",
    hotelStar: 5,
    flightClass: "premium",
    distanceToHaram: "near",
    roomType: "triple",
    programType: "premium",
    airline: "garuda",
    facilities: [
      "pembimbing-ibadah",
      "makan-3x",
      "direct-flight",
      "city-tour",
    ],
    departureCity: "jakarta",
    highlights: [
      "Akomodasi hotel bintang 5",
      "Durasi perjalanan 12 hari",
      "Fasilitas dan layanan tambahan",
    ],
  },
  {
    id: "umrah-premium",
    name: "Umrah Premium",
    price: 46_000_000,
    priceLabel: "Rp43–50 juta",
    duration: 9,
    durationLabel: "9 Hari",
    hotelStar: 5,
    flightClass: "premium",
    distanceToHaram: "near",
    roomType: "double",
    programType: "premium",
    airline: "qatar",
    facilities: [
      "pembimbing-ibadah",
      "makan-3x",
      "direct-flight",
    ],
    departureCity: "jakarta",
    highlights: [
      "Akomodasi hotel bintang 5",
      "Tipe kamar lebih nyaman",
      "Layanan kelas premium",
    ],
  },
  {
    id: "umrah-premium-plus",
    name: "Umrah Premium Plus",
    price: 52_000_000,
    priceLabel: "Rp48–55 juta",
    duration: 12,
    durationLabel: "12 Hari",
    hotelStar: 5,
    flightClass: "premium",
    distanceToHaram: "very-near",
    roomType: "double",
    programType: "premium",
    airline: "qatar",
    facilities: [
      "pembimbing-ibadah",
      "makan-3x",
      "direct-flight",
      "city-tour",
      "kereta-cepat",
    ],
    departureCity: "jakarta",
    highlights: [
      "Hotel bintang 5 dengan lokasi strategis",
      "Durasi perjalanan 12 hari",
      "Fasilitas premium dan layanan tambahan",
    ],
  },
  {
    id: "umrah-vip",
    name: "Umrah VIP",
    price: 75_000_000,
    priceLabel: "Rp65–85 juta",
    duration: 12,
    durationLabel: "9–12 Hari",
    hotelStar: 5,
    flightClass: "premium",
    distanceToHaram: "very-near",
    roomType: "double",
    programType: "vip",
    airline: "emirates",
    facilities: [
      "pembimbing-ibadah",
      "makan-3x",
      "direct-flight",
      "city-tour",
    ],
    departureCity: "jakarta",
    highlights: [
      "Layanan perjalanan eksklusif",
      "Akomodasi hotel bintang 5",
      "Fasilitas unggulan",
    ],
  },
  {
    id: "umrah-business-class",
    name: "Umrah Bussiness Class",
    price: 105_000_000,
    priceLabel: "Rp90–120 juta",
    duration: 12,
    durationLabel: "9–12 Hari",
    hotelStar: 5,
    flightClass: "business",
    distanceToHaram: "very-near",
    roomType: "double",
    programType: "vip",
    airline: "emirates",
    facilities: [
      "pembimbing-ibadah",
      "makan-3x",
      "direct-flight",
      "city-tour",
    ],
    departureCity: "jakarta",
    highlights: [
      "Mengutamakan penerbangan kelas bisnis",
      "Akomodasi hotel bintang 5",
      "Layanan perjalanan eksklusif",
    ],
  },
  {
    id: "umrah-ramadhan",
    name: "Umrah Ramadhan",
    price: 75_000_000,
    priceLabel: "Rp50–100 juta",
    duration: 14,
    durationLabel: "12–16 Hari",
    hotelStar: 5,
    flightClass: "premium",
    distanceToHaram: "very-near",
    roomType: "triple",
    programType: "ramadhan",
    airline: "saudia",
    facilities: [
      "pembimbing-ibadah",
      "makan-3x",
      "direct-flight",
      "city-tour",
    ],
    departureCity: "jakarta",
    highlights: [
      "Program keberangkatan bulan Ramadan",
      "Akomodasi hotel bintang 5",
      "Durasi perjalanan 12–16 hari",
    ],
  },
];