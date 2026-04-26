import branchJakarta from "@/assets/branch-jakarta.jpg";
import branchBandung from "@/assets/branch-bandung.jpg";
import branchSurabaya from "@/assets/branch-surabaya.jpg";
import branchYogyakarta from "@/assets/branch-yogyakarta.jpg";
import branchMedan from "@/assets/branch-medan.jpg";
import branchMakassar from "@/assets/branch-makassar.jpg";

export type Branch = {
  id: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  manager: string;
  image: string;
  mapsUrl: string;
};

export const branches: Branch[] = [
  {
    id: "jakarta",
    city: "Jakarta Pusat",
    address: "Jl. Jenderal Sudirman Kav. 21, Setiabudi, Jakarta 10220",
    phone: "+62 21 5790 1234",
    email: "jakarta@mudahamanah.co.id",
    hours: "Senin - Sabtu, 08.00 - 17.00 WIB",
    manager: "H. Abdullah Hasan, Lc.",
    image: branchJakarta,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Jenderal+Sudirman+Kav.+21+Jakarta",
  },
  {
    id: "bandung",
    city: "Bandung",
    address: "Jl. Asia Afrika No. 88, Braga, Bandung 40111",
    phone: "+62 22 4203 5678",
    email: "bandung@mudahamanah.co.id",
    hours: "Senin - Sabtu, 08.30 - 17.00 WIB",
    manager: "Ust. Ridwan Kamaludin",
    image: branchBandung,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Asia+Afrika+No.+88+Bandung",
  },
  {
    id: "surabaya",
    city: "Surabaya",
    address: "Jl. Pemuda No. 60, Embong Kaliasin, Surabaya 60271",
    phone: "+62 31 5345 9012",
    email: "surabaya@mudahamanah.co.id",
    hours: "Senin - Sabtu, 08.00 - 16.30 WIB",
    manager: "H. Muhammad Iskandar",
    image: branchSurabaya,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Pemuda+No.+60+Surabaya",
  },
  {
    id: "yogyakarta",
    city: "Yogyakarta",
    address: "Jl. Malioboro No. 45, Sosromenduran, Yogyakarta 55271",
    phone: "+62 274 5678 345",
    email: "yogya@mudahamanah.co.id",
    hours: "Senin - Sabtu, 08.30 - 17.00 WIB",
    manager: "Ust. Anwar Sanusi, M.A.",
    image: branchYogyakarta,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Malioboro+No.+45+Yogyakarta",
  },
  {
    id: "medan",
    city: "Medan",
    address: "Jl. Diponegoro No. 30, Madras Hulu, Medan 20152",
    phone: "+62 61 4561 7890",
    email: "medan@mudahamanah.co.id",
    hours: "Senin - Sabtu, 08.00 - 17.00 WIB",
    manager: "H. Yusuf Lubis, S.Ag.",
    image: branchMedan,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Diponegoro+No.+30+Medan",
  },
  {
    id: "makassar",
    city: "Makassar",
    address: "Jl. Sultan Hasanuddin No. 12, Ujung Pandang, Makassar 90111",
    phone: "+62 411 3678 234",
    email: "makassar@mudahamanah.co.id",
    hours: "Senin - Sabtu, 08.30 - 17.00 WITA",
    manager: "H. Abdul Rahman Daeng",
    image: branchMakassar,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Sultan+Hasanuddin+No.+12+Makassar",
  },
];
