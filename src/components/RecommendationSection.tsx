// src/components/RecommendationSection.tsx

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import {
  recommendPackages,
  type RecommendationInput,
  type RecommendationResult,
} from "@/lib/recommendation";
import { saveRecommendationLog, trackWebsiteActivity } from "@/lib/api";
import { useAuthSession } from "@/lib/auth";
import { toast } from "@/hooks/use-toast";
import UmrahRegistrationModal from "@/components/UmrahRegistrationModal";

import type { Facility } from "@/data/packages";

const initial: RecommendationInput = {
  budget: 55_000_000,
  duration: "medium",
  hotelStar: 5,
  flightClass: "premium",
  distanceToHaram: "near",
  roomType: "triple",
  programType: "premium",
  airline: "saudia",
  facilities: ["pembimbing-ibadah"],
  departureCity: "jakarta",
};

const facilityOptions: { label: string; value: Facility }[] = [
  { label: "Penerbangan langsung", value: "direct-flight" },
  { label: "Kereta cepat", value: "kereta-cepat" },
  { label: "City tour", value: "city-tour" },
  { label: "Pembimbing ibadah", value: "pembimbing-ibadah" },
  { label: "Makan 3 kali sehari", value: "makan-3x" },
];

export default function RecommendationSection() {
  const { isCustomer } = useAuthSession();
  const [input, setInput] = useState<RecommendationInput>(initial);
  const [results, setResults] = useState<RecommendationResult[] | null>(
    null,
  );
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [selectedPkgName, setSelectedPkgName] = useState<string | undefined>();

  const updateInput = <K extends keyof RecommendationInput>(
    key: K,
    value: RecommendationInput[K],
  ) => {
    setInput((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleFacility = (facility: Facility) => {
    setInput((prev) => {
      const alreadySelected = prev.facilities.includes(facility);

      return {
        ...prev,
        facilities: alreadySelected
          ? prev.facilities.filter((item) => item !== facility)
          : [...prev.facilities, facility],
      };
    });
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const recommendationResults = recommendPackages(input);
    setResults(recommendationResults);

    const topPkgName = recommendationResults[0]?.pkg.name || "Tidak ada paket cocok";

    trackWebsiteActivity({
      kategori: "rekomendasi",
      aksi: "Pencarian Rekomendasi Paket",
      deskripsi: `Preferensi anggaran Rp${input.budget.toLocaleString("id-ID")}, program ${input.programType}, hasil teratas: ${topPkgName}.`,
      metadata: {
        budget: input.budget,
        programType: input.programType,
        duration: input.duration,
        topResult: topPkgName,
      },
    });

    if (isCustomer && recommendationResults.length > 0) {
      saveRecommendationLog({
        budget: `Rp${input.budget.toLocaleString("id-ID")}`,
        destination: "Makkah & Madinah",
        duration: input.duration === "short" ? "≤ 9 Hari" : input.duration === "medium" ? "10–12 Hari" : "≥ 13 Hari",
        participants: 1,
        resultName: topPkgName,
        status: "Belum Dipilih",
      })
        .then(() => window.dispatchEvent(new Event("mda-registration-updated")))
        .catch(() => {});
    }

    if (recommendationResults.length > 0) {
      toast({
        title: "Rekomendasi Paket Ditemukan!",
        description: `Paket teratas yang cocok untuk Anda: ${topPkgName} (${recommendationResults[0].matchPercent}% kecocokan).`,
      });
    } else {
      toast({
        title: "Belum Ada Paket yang Sesuai",
        description: "Silakan naikkan anggaran maksimal untuk melihat pilihan paket Umrah.",
        variant: "destructive",
      });
    }

    setTimeout(() => {
      document
        .getElementById("rekomendasi-results")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const reset = () => {
    setInput(initial);
    setResults(null);
  };

  return (
    <section
      id="rekomendasi"
      className="relative overflow-hidden bg-[#F2EFEA0] py-20 md:py-28"
    >
      <div className="container mx-auto px-4">
        {/* =========================
            SECTION HEADER
        ========================== */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-green px-4 py-2 font-ui text-xs font-semibold uppercase tracking-wider text-white">
            <Sparkles size={16} />
            Rekomendasi Paket Umrah
          </span>

          <h2 className="mb-4 font-display text-3xl font-bold text-green-dark md:text-4xl">
            Temukan Paket Umrah yang Sesuai
          </h2>

          <p className="font-body text-sm leading-relaxed text-muted-foreground md:text-base">
            Tentukan anggaran dan preferensi perjalanan Anda untuk
            mendapatkan rekomendasi paket umrah berdasarkan tingkat
            kecocokan tertinggi.
          </p>
        </motion.div>

        {/* =========================
            RECOMMENDATION FORM
        ========================== */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mx-auto max-w-4xl rounded-3xl border border-green-dark/10 bg-white p-5 shadow-green md:p-9"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-light/30 text-green-dark">
              <Sparkles size={21} />
            </div>

            <div>
              <h3 className="font-bold text-green-dark">
                Preferensi Perjalanan
              </h3>
              <p className="text-sm text-muted-foreground">
                Lengkapi kriteria berikut untuk mendapatkan rekomendasi.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {/* ANGGARAN */}
            <Field title="1. Anggaran Maksimal">
              <div className="rounded-2xl bg-green-light/20 p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-muted-foreground">
                    Maksimal anggaran
                  </span>

                  <span className="text-xl font-bold text-green-dark">
                    Rp{input.budget.toLocaleString("id-ID")}
                  </span>
                </div>

                <input
                  type="range"
                  min={28_000_000}
                  max={120_000_000}
                  step={1_000_000}
                  value={input.budget}
                  onChange={(event) =>
                    updateInput("budget", Number(event.target.value))
                  }
                  className="h-2 w-full cursor-pointer accent-green-dark"
                />

                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>Rp28 juta</span>
                  <span>Rp120 juta</span>
                </div>
              </div>
            </Field>

            {/* DURASI */}
            <Field title="2. Durasi Perjalanan">
              <RadioGroup
                name="duration"
                value={input.duration}
                onChange={(value) => updateInput("duration", value)}
                options={[
                  { label: "Pendek (maks. 9 hari)", value: "short" },
                  { label: "Menengah (10–12 hari)", value: "medium" },
                  { label: "Panjang (13 hari atau lebih)", value: "long" },
                ]}
              />
            </Field>

            {/* HOTEL */}
            <Field title="3. Kategori Hotel">
              <RadioGroup
                name="hotelStar"
                value={String(input.hotelStar)}
                onChange={(value) =>
                  updateInput("hotelStar", Number(value) as 3 | 4 | 5)
                }
                options={[
                  { label: "Bintang 3", value: "3" },
                  { label: "Bintang 4", value: "4" },
                  { label: "Bintang 5", value: "5" },
                ]}
              />
            </Field>

            {/* KELAS PENERBANGAN */}
            <Field title="4. Kelas Penerbangan">
              <RadioGroup
                name="flightClass"
                value={input.flightClass}
                onChange={(value) => updateInput("flightClass", value)}
                options={[
                  { label: "Ekonomi", value: "economy" },
                  { label: "Premium", value: "premium" },
                  { label: "Business Class", value: "business" },
                ]}
              />
            </Field>

            {/* JARAK HOTEL */}
            <Field title="5. Jarak Hotel ke Masjidil Haram">
              <RadioGroup
                name="distanceToHaram"
                value={input.distanceToHaram}
                onChange={(value) =>
                  updateInput("distanceToHaram", value)
                }
                options={[
                  { label: "Jauh", value: "far" },
                  { label: "Dekat", value: "near" },
                  { label: "Sangat dekat", value: "very-near" },
                ]}
              />
            </Field>

            {/* TIPE KAMAR */}
            <Field title="6. Tipe Kamar">
              <RadioGroup
                name="roomType"
                value={input.roomType}
                onChange={(value) => updateInput("roomType", value)}
                options={[
                  { label: "Quad (4 orang)", value: "quad" },
                  { label: "Triple (3 orang)", value: "triple" },
                  { label: "Double (2 orang)", value: "double" },
                  { label: "Suite", value: "suite" },
                ]}
              />
            </Field>

            {/* JENIS PROGRAM */}
            <Field title="7. Jenis Program Umrah">
              <RadioGroup
                name="programType"
                value={input.programType}
                onChange={(value) => updateInput("programType", value)}
                options={[
                  { label: "Reguler", value: "reguler" },
                  { label: "Premium", value: "premium" },
                  { label: "VIP", value: "vip" },
                  { label: "Ramadhan", value: "ramadhan" },
                ]}
              />
            </Field>

            {/* MASKAPAI */}
            <Field title="8. Maskapai Penerbangan">
              <RadioGroup
                name="airline"
                value={input.airline}
                onChange={(value) => updateInput("airline", value)}
                options={[
                  { label: "Garuda Indonesia", value: "garuda" },
                  { label: "Saudia Airlines", value: "saudia" },
                  { label: "Qatar Airways", value: "qatar" },
                  { label: "Emirates", value: "emirates" },
                  { label: "Turkish Airlines", value: "turkish" },
                ]}
              />
            </Field>

            {/* FASILITAS */}
            <Field title="9. Fasilitas Perjalanan">
              <p className="mb-3 text-sm text-muted-foreground">
                Anda dapat memilih lebih dari satu fasilitas.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {facilityOptions.map((facility) => {
                  const checked = input.facilities.includes(facility.value);

                  return (
                    <label
                      key={facility.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${checked
                        ? "border-green-dark bg-green-light/20"
                        : "border-gray-200 hover:border-green-dark/40"
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFacility(facility.value)}
                        className="h-4 w-4 accent-green-dark"
                      />

                      <span className="text-sm font-medium text-gray-700">
                        {facility.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </Field>

            {/* KOTA KEBERANGKATAN */}
            <Field title="10. Kota Keberangkatan">
              <RadioGroup
                name="departureCity"
                value={input.departureCity}
                onChange={(value) => updateInput("departureCity", value)}
                options={[
                  { label: "Jakarta", value: "jakarta" },
                  { label: "Surabaya", value: "surabaya" },
                  { label: "Medan", value: "medan" },
                  { label: "Makassar", value: "makassar" },
                  { label: "Solo", value: "solo" },
                ]}
              />
            </Field>
          </div>

          {/* FORM ACTIONS */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-gold px-6 py-4 font-bold text-white shadow-gold transition hover:opacity-90"
            >
              <Sparkles size={18} />
              Cari Rekomendasi
            </button>

            <button
              type="button"
              onClick={reset}
              className="flex items-center justify-center gap-2 rounded-xl border border-green-dark/20 px-6 py-4 font-semibold text-green-dark transition hover:bg-green-light/20"
            >
              <RotateCcw size={17} />
              Reset
            </button>
          </div>
        </motion.form>

        {/* =========================
            RECOMMENDATION RESULTS
        ========================== */}
        {results !== null && (
          <div
            id="rekomendasi-results"
            className="mx-auto mt-16 max-w-5xl scroll-mt-24"
          >
            <div className="mb-8 text-center">
              <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-green-dark">
                <TrendingUp size={17} />
                Hasil Rekomendasi
              </span>

              <h3 className="text-2xl font-bold text-green-dark md:text-3xl">
                Paket Umrah yang Sesuai untuk Anda
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Berikut paket dengan persentase kecocokan tertinggi
                berdasarkan preferensi yang Anda masukkan.
              </p>

              {results[0]?.isBudgetFallback && (
                <div className="mx-auto mt-5 max-w-2xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-left">
                  <p className="text-sm font-semibold text-amber-800">
                    Rekomendasi Alternatif Berdasarkan Anggaran
                  </p>
                  <p className="mt-1 text-sm text-amber-700">
                    Belum ditemukan paket dengan tingkat kecocokan minimal
                    50%. Oleh karena itu, sistem menampilkan paket alternatif
                    yang masih sesuai dengan anggaran maksimal Anda.
                  </p>
                </div>
              )}
            </div>

            {results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-green-dark/30 bg-white p-8 text-center">
                <h4 className="mb-2 font-bold text-green-dark">
                  Belum Ada Paket yang Sesuai
                </h4>

                <p className="text-sm text-muted-foreground">
                  Belum tersedia paket yang memenuhi anggaran maksimal
                  Anda. Silakan sesuaikan anggaran untuk melihat
                  rekomendasi lainnya.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {results.map((result, index) => (
                  <motion.div
                    key={result.pkg.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex flex-col rounded-2xl border border-green-dark/10 bg-white p-6 shadow-green"
                  >
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div>
                        <span className="mb-2 inline-block rounded-full bg-green-light/30 px-3 py-1 text-xs font-semibold text-green-dark">
                          Rekomendasi {index + 1}
                        </span>

                        <h4 className="text-lg font-bold text-green-dark">
                          {result.pkg.name}
                        </h4>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="text-2xl font-bold text-green-dark">
                          {result.matchPercent}%
                        </div>
                        <span className="text-xs text-muted-foreground">
                          Kecocokan
                        </span>
                      </div>
                    </div>

                    <div className="mb-5">
                      <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                        <span>Skor kecocokan</span>
                        <span>{result.matchPercent}%</span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-gradient-green transition-all"
                          style={{
                            width: `${result.matchPercent}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="mb-5 space-y-2 text-sm text-gray-600">
                      <p>
                        <strong className="text-green-dark">Durasi:</strong>{" "}
                        {result.pkg.durationLabel}
                      </p>

                      <p>
                        <strong className="text-green-dark">Hotel:</strong>{" "}
                        Bintang {result.pkg.hotelStar}
                      </p>

                      <p>
                        <strong className="text-green-dark">Harga:</strong>{" "}
                        {result.pkg.priceLabel}
                      </p>
                    </div>

                    <div className="mb-6 flex-1">
                      <h5 className="mb-3 text-sm font-bold text-green-dark">
                        Kriteria yang Sesuai
                      </h5>

                      {result.reasons.length > 0 ? (
                        <ul className="space-y-2">
                          {result.reasons.map((reason) => (
                            <li
                              key={reason}
                              className="flex items-start gap-2 text-sm text-gray-600"
                            >
                              <Check
                                size={16}
                                className="mt-0.5 shrink-0 text-green-dark"
                              />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          Paket memenuhi batas anggaran dan memiliki
                          tingkat kecocokan berdasarkan kriteria lainnya.
                        </p>
                      )}
                    </div>

                    <div className="mt-auto flex flex-col gap-2">
                      {isCustomer && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPkgName(result.pkg.name);
                            setRegisterModalOpen(true);
                          }}
                          className="flex items-center justify-center rounded-xl bg-[#294236] px-5 py-3 text-sm font-bold text-[#F2EFEA] transition hover:bg-[#1e3128]"
                        >
                          Daftar Paket Ini
                        </button>
                      )}
                      <a
                        href="#contact"
                        className="flex items-center justify-center rounded-xl bg-gradient-gold px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                      >
                        Konsultasi Paket
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <UmrahRegistrationModal
        open={registerModalOpen}
        onOpenChange={setRegisterModalOpen}
        preselectedPackageName={selectedPkgName}
      />
    </section>
  );
}

/* =========================
   FIELD COMPONENT
========================== */

function Field({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="mb-4 text-sm font-bold text-green-dark md:text-base">
        {title}
      </h4>

      {children}
    </motion.div>
  );
}

/* =========================
   RADIO GROUP COMPONENT
========================== */

function RadioGroup<T extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: T;
  options: { label: string; value: T }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {options.map((option) => {
        const selected = value === option.value;

        return (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${selected
              ? "border-green-dark bg-green-light/20"
              : "border-gray-200 hover:border-green-dark/40"
              }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 accent-green-dark"
            />

            <span className="text-sm font-medium text-gray-700">
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}