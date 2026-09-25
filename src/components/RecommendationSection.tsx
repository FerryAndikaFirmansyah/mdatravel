import {
  recommendPackages,
  type RecommendationInput,
  type RecommendationResult,
} from "@/lib/recommendation";
import { motion } from "framer-motion";
import { Check, RotateCcw, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";

const initial: RecommendationInput = {
  budget: 35_000_000,
  duration: "medium",
  hotelStar: 5,
  flightClass: "premium",
  distanceToHaram: "near",
  roomType: "triple",
};

const RecommendationSection = () => {
  const [input, setInput] = useState<RecommendationInput>(initial);
  const [results, setResults] = useState<RecommendationResult[] | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setResults(recommendPackages(input));
    setTimeout(() => {
      document
        .getElementById("rekomendasi-results")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const reset = () => {
    setInput(initial);
    setResults(null);
  };

  return (
    <section id="rekomendasi" className="py-20 bg-green-light/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-gold text-foreground px-4 py-1.5 rounded-full text-xs font-bold mb-3">
            <Sparkles size={14} /> Recommendation
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            Recommendation Umrah Packages
          </h2>
          <p className="text-muted-foreground mt-4">
            Choose the Umrah package criteria you want.
          </p>
        </motion.div>

        <form
          onSubmit={submit}
          className="max-w-3xl mx-auto bg-card border border-border rounded-2xl shadow-lg p-6 md:p-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Maximal Budget:{" "}
              <span className="text-primary">
                Rp {input.budget.toLocaleString("id-ID")}
              </span>
            </label>
            <input
              type="range"
              min={20_000_000}
              max={70_000_000}
              step={1_000_000}
              value={input.budget}
              onChange={(e) =>
                setInput({ ...input, budget: Number(e.target.value) })
              }
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Rp 20jt</span>
              <span>Rp 70jt</span>
            </div>
          </div>

          <Field label="Durasi Perjalanan">
            {[
              { v: "short", l: "Singkat (≤ 9 hari)" },
              { v: "medium", l: "Sedang (10–12 hari)" },
              { v: "long", l: "Panjang (≥ 13 hari)" },
            ].map((opt) => (
              <Radio
                key={opt.v}
                name="duration"
                value={opt.v}
                current={input.duration}
                label={opt.l}
                onChange={(v) =>
                  setInput({
                    ...input,
                    duration: v as RecommendationInput["duration"],
                  })
                }
              />
            ))}
          </Field>

          <Field label="Hotel Class">
            {[
              { v: 3, l: "Star 3" },
              { v: 4, l: "Star 4" },
              { v: 5, l: "Star 5" },
            ].map((opt) => (
              <Radio
                key={opt.v}
                name="hotel"
                value={String(opt.v)}
                current={String(input.hotelStar)}
                label={opt.l}
                onChange={(v) =>
                  setInput({ ...input, hotelStar: Number(v) as 3 | 4 | 5 })
                }
              />
            ))}
          </Field>

          <Field label="Flight Class">
            {[
              { v: "economy", l: "Economy" },
              { v: "premium", l: "Premium Economy" },
              { v: "business", l: "Business Class" },
            ].map((opt) => (
              <Radio
                key={opt.v}
                name="flight"
                value={opt.v}
                current={input.flightClass}
                label={opt.l}
                onChange={(v) =>
                  setInput({
                    ...input,
                    flightClass: v as RecommendationInput["flightClass"],
                  })
                }
              />
            ))}
          </Field>

          <Field label="Distance to Mosque">
            {[
              { v: "far", l: "Standard(>500m)" },
              { v: "near", l: "Near (100–500m)" },
              { v: "very-near", l: "Very Near (<100m)" },
            ].map((opt) => (
              <Radio
                key={opt.v}
                name="distance"
                value={opt.v}
                current={input.distanceToHaram}
                label={opt.l}
                onChange={(v) =>
                  setInput({
                    ...input,
                    distanceToHaram:
                      v as RecommendationInput["distanceToHaram"],
                  })
                }
              />
            ))}
          </Field>

          <Field label="Type Room">
            {[
              { v: "quad", l: "Quad (4 people)" },
              { v: "triple", l: "Triple (3 people)" },
              { v: "double", l: "Double (2 people)" },
              { v: "suite", l: "Suite Premium" },
            ].map((opt) => (
              <Radio
                key={opt.v}
                name="room"
                value={opt.v}
                current={input.roomType}
                label={opt.l}
                onChange={(v) =>
                  setInput({
                    ...input,
                    roomType: v as RecommendationInput["roomType"],
                  })
                }
              />
            ))}
          </Field>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-gradient-green text-primary-foreground font-semibold py-3 rounded-lg shadow-green hover:scale-[1.02] transition-transform inline-flex items-center justify-center gap-2"
            >
              <Sparkles size={18} /> Calculate Recommendation
            </button>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-3 border border-border rounded-lg font-semibold text-foreground hover:bg-muted transition-colors inline-flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </form>

        {results && (
          <div id="rekomendasi-results" className="max-w-5xl mx-auto mt-16">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-3xl font-display font-bold text-center text-foreground mb-2"
            >
              Recommendation Result
            </motion.h3>
            <p className="text-center text-muted-foreground mb-8">
              Sorted by the highest compatibility with your preferences
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {results.map((r, idx) => (
                <motion.div
                  key={r.pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className={`relative rounded-2xl p-6 border-2 transition-all ${idx === 0
                    ? "bg-gradient-green text-primary-foreground border-gold shadow-2xl scale-[1.02]"
                    : "bg-card border-border"
                    }`}
                >
                  {idx === 0 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-gold text-foreground text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                      <TrendingUp size={12} /> MOST SUITABLE
                    </div>
                  )}

                  <h4 className="text-xl font-display font-bold mb-1">
                    {r.pkg.name}
                  </h4>
                  <p
                    className={`text-sm mb-3 ${idx === 0
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                      }`}
                  >
                    {r.pkg.duration} day • Star {r.pkg.hotelStar}
                  </p>

                  <div className="mb-4">
                    <span className="text-sm">Rp</span>
                    <span className="text-3xl font-bold font-display ml-1">
                      {r.pkg.priceLabel}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Compatibility Score</span>
                      <span>{r.matchPercent}%</span>
                    </div>
                    <div
                      className={`h-2 rounded-full overflow-hidden ${idx === 0 ? "bg-primary-foreground/20" : "bg-muted"
                        }`}
                    >
                      <div
                        className={
                          idx === 0
                            ? "h-full bg-gold"
                            : "h-full bg-gradient-green"
                        }
                        style={{ width: `${r.matchPercent}%` }}
                      />
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm mb-5">
                    {r.reasons.map((reason, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className={`mt-0.5 flex-shrink-0 ${idx === 0 ? "text-gold" : "text-primary"
                            }`}
                        />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`block text-center py-2.5 rounded-lg font-semibold transition-transform hover:scale-105 ${idx === 0
                      ? "bg-gradient-gold text-foreground shadow-gold"
                      : "bg-primary text-primary-foreground"
                      }`}
                  >
                    Choose This Package
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const Field = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div>
    <label className="block text-sm font-semibold text-foreground mb-2">
      {label}
    </label>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{children}</div>
  </div>
);

const Radio = ({
  name,
  value,
  current,
  label,
  onChange,
}: {
  name: string;
  value: string;
  current: string;
  label: string;
  onChange: (v: string) => void;
}) => {
  const active = current === value;
  return (
    <label
      className={`cursor-pointer text-sm px-3 py-2.5 rounded-lg border-2 text-center transition-all ${active
        ? "border-primary bg-primary/10 text-primary font-semibold"
        : "border-border bg-background text-foreground hover:border-primary/50"
        }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={active}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      {label}
    </label>
  );
};

export default RecommendationSection;
