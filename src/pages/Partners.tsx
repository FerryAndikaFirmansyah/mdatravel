import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hotelPartners, airlinePartners, businessPartners, type Partner } from "@/data/partners";
import { Hotel, Plane, Handshake, BadgeCheck } from "lucide-react";

const Section = ({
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
  <section className="py-16">
    <div className="container mx-auto px-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-gradient-green text-primary-foreground p-2.5 rounded-lg">
          <Icon size={20} />
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">{title}</h2>
      </div>
      <p className="text-muted-foreground mb-8">{subtitle}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {partners.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="bg-card border border-border rounded-xl p-5 hover:shadow-lg hover:border-accent/50 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-display font-bold text-foreground">{p.name}</h3>
              <BadgeCheck size={18} className="text-accent flex-shrink-0" />
            </div>
            <p className="text-sm text-muted-foreground mb-3">{p.description}</p>
            <span className="inline-block text-xs bg-green-light text-primary px-3 py-1 rounded-full font-semibold">
              {p.category}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const PartnersPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-8"
          >
            <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Mitra Terpercaya</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Bekerja Sama dengan yang Terbaik
            </h1>
            <p className="text-muted-foreground mt-4">
              Kami berkolaborasi dengan partner kelas dunia agar setiap jamaah mendapatkan pelayanan terbaik di setiap aspek perjalanan.
            </p>
          </motion.div>
        </div>

        <Section
          title="Hotel Partners"
          subtitle="Akomodasi premium di Makkah dan Madinah dekat dengan Masjidil Haram dan Masjid Nabawi."
          icon={Hotel}
          partners={hotelPartners}
        />
        <div className="bg-green-light/40">
          <Section
            title="Airline Partners"
            subtitle="Maskapai resmi pilihan dengan layanan halal dan jadwal penerbangan terjamin."
            icon={Plane}
            partners={airlinePartners}
          />
        </div>
        <Section
          title="Business Partners"
          subtitle="Lembaga keuangan, asuransi, dan otoritas resmi yang mendukung perjalanan ibadah Anda."
          icon={Handshake}
          partners={businessPartners}
        />
      </main>
      <Footer />
    </div>
  );
};

export default PartnersPage;
