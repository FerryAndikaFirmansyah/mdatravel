export type Partner = {
  name: string;
  /** Short label shown inside the logo card */
  short: string;
  /** Tailwind text color class for the brand tone */
  tone: string;
};

export const hotelPartners: Partner[] = [
  { name: "Swissôtel Al Maqam Makkah", short: "Swissôtel", tone: "text-red-600" },
  { name: "Fairmont Makkah Clock Tower", short: "Fairmont", tone: "text-blue-900" },
  { name: "Pullman ZamZam Madinah", short: "Pullman", tone: "text-sky-700" },
  { name: "Anwar Al Madinah Mövenpick", short: "Mövenpick", tone: "text-amber-700" },
  { name: "Hilton Suites Makkah", short: "Hilton", tone: "text-blue-700" },
  { name: "Dar Al Taqwa Madinah", short: "Dar Al Taqwa", tone: "text-emerald-700" },
];

export const airlinePartners: Partner[] = [
  { name: "Saudi Arabian Airlines", short: "Saudia", tone: "text-emerald-700" },
  { name: "Garuda Indonesia", short: "Garuda", tone: "text-sky-700" },
  { name: "Emirates", short: "Emirates", tone: "text-red-600" },
  { name: "Qatar Airways", short: "Qatar", tone: "text-rose-900" },
  { name: "Etihad Airways", short: "Etihad", tone: "text-amber-700" },
  { name: "Turkish Airlines", short: "Turkish", tone: "text-red-700" },
];

export const businessPartners: Partner[] = [
  { name: "Bank Syariah Indonesia", short: "BSI", tone: "text-emerald-700" },
  { name: "Bank Muamalat", short: "Muamalat", tone: "text-purple-800" },
  { name: "BPKH", short: "BPKH", tone: "text-blue-900" },
  { name: "Kementerian Agama RI", short: "Kemenag", tone: "text-emerald-800" },
  { name: "Asuransi Sinarmas Syariah", short: "Sinarmas", tone: "text-red-700" },
  { name: "Telkomsel Haji & Umrah", short: "Telkomsel", tone: "text-red-600" },
];
