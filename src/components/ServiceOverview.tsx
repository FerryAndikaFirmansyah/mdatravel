
import { motion } from "framer-motion";
import {
  Shield,
  Plane,
  Users,
  BookOpen,
  Hotel,
  HeartHandshake,
} from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Legalitas Resmi",
    desc: "Penyelenggaraan perjalanan umrah dengan legalitas dan perizinan resmi sesuai ketentuan Kementerian Agama Republik Indonesia.",
  },
  {
    icon: Plane,
    title: "Penerbangan Nyaman",
    desc: "Bekerja sama dengan maskapai penerbangan terpercaya untuk mendukung kenyamanan perjalanan ibadah Anda.",
  },
  {
    icon: Hotel,
    title: "Akomodasi Pilihan",
    desc: "Pilihan hotel yang nyaman dan strategis untuk memudahkan jamaah beribadah di sekitar Masjidil Haram dan Masjid Nabawi.",
  },
  {
    icon: BookOpen,
    title: "Bimbingan Manasik",
    desc: "Pembekalan dan bimbingan manasik umrah sebelum keberangkatan bersama pembimbing yang berpengalaman.",
  },
  {
    icon: Users,
    title: "Pembimbing Profesional",
    desc: "Didampingi pembimbing perjalanan ibadah yang siap membantu jamaah selama menjalankan ibadah di Tanah Suci.",
  },
  {
    icon: HeartHandshake,
    title: "Pelayanan Sepenuh Hati",
    desc: "Dukungan dan pendampingan bagi jamaah mulai dari persiapan keberangkatan hingga perjalanan ibadah selesai.",
  },
];

const ServiceOverview = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="mb-2 font-ui text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Layanan Kami
          </p>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Mengapa Harus Memilih Kami?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.09, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl hover:border-accent/50 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-gradient-gold group-hover:shadow-gold transition-all duration-500">
                <service.icon className="w-7 h-7 text-primary group-hover:text-foreground transition-colors duration-500" />
              </div>

              <h3 className="mb-2 font-ui text-lg font-semibold text-foreground">
                {service.title}
              </h3>

              <p className="font-body text-sm leading-relaxed text-muted-foreground">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
