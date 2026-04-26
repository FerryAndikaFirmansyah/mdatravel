export type Partner = {
  name: string;
  description: string;
  category: string;
};

export const hotelPartners: Partner[] = [
  { name: "Swissôtel Al Maqam Makkah", description: "Bintang 5 • 50m dari Masjidil Haram", category: "Makkah" },
  { name: "Fairmont Makkah Clock Royal Tower", description: "Bintang 5 • View Ka'bah", category: "Makkah" },
  { name: "Pullman ZamZam Madinah", description: "Bintang 5 • Depan Masjid Nabawi", category: "Madinah" },
  { name: "Anwar Al Madinah Mövenpick", description: "Bintang 5 • 100m dari Nabawi", category: "Madinah" },
  { name: "Hilton Suites Makkah", description: "Bintang 5 • Akses langsung Haram", category: "Makkah" },
  { name: "Dar Al Taqwa Madinah", description: "Bintang 5 • Pintu King Fahd", category: "Madinah" },
];

export const airlinePartners: Partner[] = [
  { name: "Saudi Arabian Airlines", description: "Direct flight CGK - JED", category: "Full Service" },
  { name: "Garuda Indonesia", description: "Maskapai resmi BUMN Indonesia", category: "Full Service" },
  { name: "Emirates", description: "Transit Dubai • Bintang 5 Skytrax", category: "Full Service" },
  { name: "Qatar Airways", description: "Transit Doha • World's Best Airline", category: "Full Service" },
  { name: "Etihad Airways", description: "Transit Abu Dhabi", category: "Full Service" },
  { name: "Turkish Airlines", description: "Transit Istanbul • makanan halal", category: "Full Service" },
];

export const businessPartners: Partner[] = [
  { name: "Bank Syariah Indonesia", description: "Mitra pembiayaan Umrah syariah", category: "Finance" },
  { name: "Bank Muamalat", description: "Tabungan Umrah & cicilan ringan", category: "Finance" },
  { name: "BPKH (Badan Pengelola Keuangan Haji)", description: "Mitra terdaftar resmi", category: "Government" },
  { name: "Kementerian Agama RI", description: "Penyelenggara Perjalanan Ibadah Umrah berizin", category: "Government" },
  { name: "Asuransi Sinarmas Syariah", description: "Asuransi perjalanan jamaah", category: "Insurance" },
  { name: "Telkomsel Haji & Umrah", description: "Paket roaming khusus Tanah Suci", category: "Telecommunication" },
];
