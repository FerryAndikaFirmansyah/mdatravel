
import {
  umrahPackages,
  type UmrahPackage,
  type Facility,
  type ProgramType,
  type Airline,
  type DepartureCity,
  type FlightClass,
  type DistanceToHaram,
  type RoomType,
} from "@/data/packages";

export type RecommendationInput = {
  budget: number;
  duration: "short" | "medium" | "long";
  hotelStar: 3 | 4 | 5;
  flightClass: FlightClass;
  distanceToHaram: DistanceToHaram;
  roomType: RoomType;
  programType: ProgramType;
  airline: Airline;
  facilities: Facility[];
  departureCity: DepartureCity;
};

export type RecommendationResult = {
  pkg: UmrahPackage;
  score: number;
  matchPercent: number;
  reasons: string[];
  isBudgetFallback: boolean;
};

const MINIMUM_MATCH_PERCENT = 50;

const WEIGHTS = {
  duration: 15,
  hotelStar: 15,
  flightClass: 10,
  distanceToHaram: 10,
  roomType: 10,
  programType: 15,
  airline: 10,
  facilities: 10,
  departureCity: 5,
};

function isDurationMatch(
  packageDuration: number,
  selectedDuration: RecommendationInput["duration"],
): boolean {
  if (selectedDuration === "short") {
    return packageDuration <= 9;
  }

  if (selectedDuration === "medium") {
    return packageDuration >= 10 && packageDuration <= 12;
  }

  return packageDuration >= 13;
}

export function recommendPackages(
  input: RecommendationInput,
): RecommendationResult[] {
  // 1. Filter paket berdasarkan anggaran maksimal.
  const affordablePackages = umrahPackages.filter(
    (pkg) => pkg.price <= input.budget,
  );

  // Tidak ada paket yang memenuhi anggaran.
  if (affordablePackages.length === 0) {
    return [];
  }

  // 2. Hitung skor kecocokan setiap paket yang sesuai anggaran.
  const scoredPackages: RecommendationResult[] =
    affordablePackages.map((pkg) => {
      let score = 0;
      let totalWeight = 0;
      const reasons: string[] = [];

      const addScore = (
        weight: number,
        isMatch: boolean,
        reason: string,
      ) => {
        totalWeight += weight;

        if (isMatch) {
          score += weight;
          reasons.push(reason);
        }
      };

      addScore(
        WEIGHTS.duration,
        isDurationMatch(pkg.duration, input.duration),
        `Durasi perjalanan sesuai: ${pkg.durationLabel}`,
      );

      addScore(
        WEIGHTS.hotelStar,
        pkg.hotelStar === input.hotelStar,
        `Hotel bintang ${input.hotelStar}`,
      );

      addScore(
        WEIGHTS.flightClass,
        pkg.flightClass === input.flightClass,
        "Kelas penerbangan sesuai pilihan",
      );

      addScore(
        WEIGHTS.distanceToHaram,
        pkg.distanceToHaram === input.distanceToHaram,
        "Jarak hotel sesuai pilihan",
      );

      addScore(
        WEIGHTS.roomType,
        pkg.roomType === input.roomType,
        "Tipe kamar sesuai pilihan",
      );

      addScore(
        WEIGHTS.programType,
        pkg.programType === input.programType,
        "Jenis program umrah sesuai pilihan",
      );

      addScore(
        WEIGHTS.airline,
        pkg.airline === input.airline,
        "Maskapai sesuai pilihan",
      );

      // Penilaian fasilitas pilihan jamak.
      if (input.facilities.length > 0) {
        const matchedFacilities = input.facilities.filter(
          (facility) => pkg.facilities.includes(facility),
        );

        const facilityScore =
          matchedFacilities.length / input.facilities.length;

        totalWeight += WEIGHTS.facilities;
        score += WEIGHTS.facilities * facilityScore;

        if (matchedFacilities.length > 0) {
          reasons.push(
            `${matchedFacilities.length} dari ${input.facilities.length} fasilitas sesuai`,
          );
        }
      }

      addScore(
        WEIGHTS.departureCity,
        pkg.departureCity === input.departureCity,
        "Kota keberangkatan sesuai pilihan",
      );

      const matchPercent =
        totalWeight > 0
          ? Math.round((score / totalWeight) * 100)
          : 0;

      return {
        pkg,
        score,
        matchPercent,
        reasons,
        isBudgetFallback: false,
      };
    });

  // 3. Urutkan berdasarkan skor kecocokan tertinggi.
  const rankedPackages = [...scoredPackages].sort(
    (a, b) =>
      b.matchPercent - a.matchPercent ||
      b.score - a.score ||
      a.pkg.price - b.pkg.price,
  );

  // 4. Ambil paket yang mencapai batas kecocokan minimal.
  const suitablePackages = rankedPackages.filter(
    (result) =>
      result.matchPercent >= MINIMUM_MATCH_PERCENT,
  );

  // Jika ada paket yang cocok, tampilkan maksimal 3 paket terbaik.
  if (suitablePackages.length > 0) {
    return suitablePackages.slice(0, 3);
  }

  // 5. FALLBACK:
  // Jika tidak ada paket yang mencapai batas kecocokan,
  // rekomendasikan paket berdasarkan anggaran pengguna.
  // Harga tertinggi yang masih berada dalam anggaran diprioritaskan.
  return [...scoredPackages]
    .sort(
      (a, b) =>
        b.pkg.price - a.pkg.price ||
        b.matchPercent - a.matchPercent,
    )
    .slice(0, 3)
    .map((result) => ({
      ...result,
      isBudgetFallback: true,
      reasons: [
        "Direkomendasikan berdasarkan anggaran maksimal Anda",
        ...result.reasons,
      ],
    }));
}
