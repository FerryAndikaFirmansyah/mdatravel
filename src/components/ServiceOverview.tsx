import { motion } from "framer-motion";
import { Shield, Plane, Users, BookOpen, Hotel, HeartHandshake } from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Legalitas Resmi",
    desc: "Terdaftar resmi di Kementerian Agama RI dengan izin penyelenggaraan Umrah.",
  },
  {
    icon: Plane,
    title: "Penerbangan Nyaman",
    desc: "Bekerja sama dengan maskapai terpercaya untuk kenyamanan perjalanan Anda.",
  },
  {
    icon: Hotel,
    title: "Hotel Premium",
    desc: "Akomodasi terbaik di dekat Masjidil Haram dan Masjid Nabawi.",
  },
  {
    icon: BookOpen,
    title: "Bimbingan Manasik",
    desc: "Pelatihan manasik lengkap sebelum keberangkatan bersama ustadz.",
  },
  {
    icon: Users,
    title: "Mutawwif Profesional",
    desc: "Pembimbing ibadah berpengalaman mendampingi selama di Tanah Suci.",
  },
  {
    icon: HeartHandshake,
    title: "Layanan Sepenuh Hati",
    desc: "Customer service 24 jam dan pendampingan penuh dari awal hingga akhir.",
  },
];

const ServiceOverview = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Layanan Kami</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Kenapa Memilih Kami?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl hover:border-accent/50 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-gradient-gold group-hover:shadow-gold transition-all duration-500">
                <service.icon className="w-7 h-7 text-primary group-hover:text-foreground transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
