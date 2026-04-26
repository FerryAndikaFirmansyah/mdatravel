import { motion } from "framer-motion";
import { hotelPartners, airlinePartners, businessPartners, type Partner } from "@/data/partners";
import { Hotel, Plane, Handshake } from "lucide-react";

const LogoCard = ({ p, i }: { p: Partner; i: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.05, duration: 0.4 }}
    title={p.name}
    className="group h-24 md:h-28 bg-card border border-border rounded-xl flex items-center justify-center px-4 grayscale hover:grayscale-0 hover:shadow-lg hover:-translate-y-1 hover:border-accent/50 transition-all duration-300"
  >
    <span
      className={`font-display font-extrabold text-lg md:text-xl tracking-tight text-center ${p.tone}`}
    >
      {p.short}
    </span>
  </motion.div>
);

const LogoRow = ({
  title,
  subtitle,
  icon: Icon,
  partners,
}: {
  title: string;
  subtitle: string;
  icon: typeof Hotel;
  partners: Partner[];
}) => (
  <div>
    <div className="flex items-center gap-3 mb-1.5">
      <div className="bg-gradient-green text-primary-foreground p-2 rounded-lg">
        <Icon size={18} />
      </div>
      <h3 className="text-2xl font-display font-bold text-foreground">{title}</h3>
    </div>
    <p className="text-muted-foreground mb-6 text-sm">{subtitle}</p>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {partners.map((p, i) => (
        <LogoCard key={p.name} p={p} i={i} />
      ))}
    </div>
  </div>
);

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">
            Mitra Terpercaya
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Bekerja Sama dengan yang Terbaik
          </h2>
          <p className="text-muted-foreground mt-4">
            Kami berkolaborasi dengan partner kelas dunia agar setiap jamaah mendapatkan pelayanan
            terbaik di setiap aspek perjalanan.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-12">
          <LogoRow
            title="Hotel Partners"
            subtitle="Akomodasi premium di Makkah dan Madinah dekat Masjidil Haram & Masjid Nabawi."
            icon={Hotel}
            partners={hotelPartners}
          />
          <LogoRow
            title="Airline Partners"
            subtitle="Maskapai resmi pilihan dengan layanan halal dan jadwal penerbangan terjamin."
            icon={Plane}
            partners={airlinePartners}
          />
          <LogoRow
            title="Business Partners"
            subtitle="Lembaga keuangan, asuransi, dan otoritas resmi yang mendukung perjalanan Anda."
            icon={Handshake}
            partners={businessPartners}
          />
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
