import { umrahPackages, type UmrahPackage } from "@/data/packages";

export type RecommendationInput = {
  budget: number; // in IDR
  duration: "short" | "medium" | "long"; // <=9 / 10-12 / >=13
  hotelStar: 3 | 4 | 5;
  flightClass: "economy" | "premium" | "business";
  distanceToHaram: "far" | "near" | "very-near";
  roomType: "quad" | "triple" | "double" | "suite";
};

export type RecommendationResult = {
  pkg: UmrahPackage;
  score: number;
  matchPercent: number;
  reasons: string[];
};

/**
 * Decision-tree based scoring.
 * Each attribute acts as a node; matching the ideal branch awards points.
 * The package with the highest score is recommended.
 */
export function recommendPackages(input: RecommendationInput): RecommendationResult[] {
  const results = umrahPackages.map((pkg) => {
    const reasons: string[] = [];
    let score = 0;
    const maxScore = 6;

    // Node 1: Budget (must afford)
    if (input.budget >= pkg.price) {
      score += 1;
      reasons.push(`Sesuai budget Anda (Rp${pkg.priceLabel})`);
    } else {
      reasons.push(`⚠ Melebihi budget Rp${input.budget.toLocaleString("id-ID")}`);
    }

    // Node 2: Duration
    const durBucket =
      pkg.duration <= 9 ? "short" : pkg.duration <= 12 ? "medium" : "long";
    if (durBucket === input.duration) {
      score += 1;
      reasons.push(`Durasi ${pkg.duration} hari sesuai preferensi`);
    }

    // Node 3: Hotel star
    if (pkg.hotelStar === input.hotelStar) {
      score += 1;
      reasons.push(`Hotel bintang ${pkg.hotelStar} sesuai pilihan`);
    } else if (Math.abs(pkg.hotelStar - input.hotelStar) === 1) {
      score += 0.5;
    }

    // Node 4: Flight class
    if (pkg.flightClass === input.flightClass) {
      score += 1;
      reasons.push(`Penerbangan ${pkg.flightClass} sesuai`);
    }

    // Node 5: Distance to Haram
    if (pkg.distanceToHaram === input.distanceToHaram) {
      score += 1;
      reasons.push(`Jarak ke Haram sesuai (${pkg.distanceToHaram})`);
    }

    // Node 6: Room type
    if (pkg.roomType === input.roomType) {
      score += 1;
      reasons.push(`Tipe kamar ${pkg.roomType} sesuai`);
    }

    return {
      pkg,
      score,
      matchPercent: Math.round((score / maxScore) * 100),
      reasons,
    };
  });

  return results.sort((a, b) => b.score - a.score);
}
