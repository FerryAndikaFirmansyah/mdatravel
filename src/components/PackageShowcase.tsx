import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const packages = [
  {
    name: "Paket Hemat",
    price: "25.000.000",
    duration: "9 Hari",
    hotel: "Hotel Bintang 3",
    popular: false,
    features: [
      "Tiket pesawat PP",
      "Hotel dekat Masjidil Haram",
      "Makan 3x sehari (catering)",
      "Visa Umrah",
      "Bimbingan manasik",
      "Mutawwif berpengalaman",
      "Perlengkapan Umrah",
    ],
  },
  {
    name: "Paket Premium",
    price: "35.000.000",
    duration: "12 Hari",
    hotel: "Hotel Bintang 5",
    popular: true,
    features: [
      "Tiket pesawat PP (direct flight)",
      "Hotel Bintang 5 dekat Haram",
      "Makan 3x sehari (buffet hotel)",
      "Visa Umrah",
      "Bimbingan manasik intensif",
      "Ustadz pembimbing",
      "City tour Makkah & Madinah",
      "Handling & porter",
      "Perlengkapan Umrah lengkap",
    ],
  },
  {
    name: "Paket VIP",
    price: "55.000.000",
    duration: "14 Hari",
    hotel: "Hotel Bintang 5+",
    popular: false,
    features: [
      "Tiket pesawat PP (business class)",
      "Suite room view Ka'bah",
      "Makan premium all inclusive",
      "Visa Umrah prioritas",
      "Manasik private",
      "Ustadz pembimbing privat",
      "City tour lengkap",
      "Laundry service",
      "Asuransi perjalanan premium",
      "Oleh-oleh eksklusif",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const PackageShowcase = () => {
  return (
    <section id="packages" className="py-24 bg-green-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Pilihan Paket</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Paket Umrah Terbaik
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan dan budget Anda. Semua paket sudah termasuk layanan lengkap.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                pkg.popular
                  ? "bg-gradient-green text-primary-foreground shadow-2xl scale-105 border-2 border-gold"
                  : "bg-card text-card-foreground shadow-lg border border-border hover:shadow-xl"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-gold text-foreground text-sm font-bold px-4 py-1 rounded-full flex items-center gap-1">
                  <Star size={14} /> Terpopuler
                </div>
              )}

              <h3 className="text-2xl font-display font-bold mb-2">{pkg.name}</h3>
              <p className={`text-sm mb-4 ${pkg.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {pkg.duration} • {pkg.hotel}
              </p>

              <div className="mb-6">
                <span className="text-sm">Rp</span>
                <span className="text-4xl font-bold font-display ml-1">{pkg.price}</span>
                <span className={`text-sm ${pkg.popular ? "text-primary-foreground/60" : "text-muted-foreground"}`}>/pax</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check size={16} className={`mt-0.5 flex-shrink-0 ${pkg.popular ? "text-gold" : "text-primary"}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                  pkg.popular
                    ? "bg-gradient-gold text-foreground shadow-gold"
                    : "bg-primary text-primary-foreground shadow-green"
                }`}
              >
                Pilih Paket
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackageShowcase;
