import { motion } from "framer-motion";
import medinaImage from "@/assets/medina-mosque.jpg";

const AboutUs = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={medinaImage}
                alt="Masjid Nabawi di Madinah"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-primary-foreground font-display text-2xl font-bold">10+ Tahun Melayani Umat</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Tentang Kami</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Mudah dan Amanah Travel
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Mudah dan Amanah Travel adalah biro perjalanan Umrah dan Haji terpercaya yang telah melayani ribuan jamaah Indonesia sejak 2014. Kami berkomitmen memberikan pelayanan terbaik dengan mengedepankan kenyamanan, keamanan, dan keberkahan dalam setiap perjalanan ibadah.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Dengan tim profesional dan berpengalaman, kami memastikan setiap jamaah mendapatkan pengalaman ibadah yang khusyuk dan berkesan. Izin resmi Kementerian Agama RI menjadi jaminan legalitas dan kepercayaan kami.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "5000+", label: "Jamaah Terlayani" },
                { value: "50+", label: "Keberangkatan" },
                { value: "4.9/5", label: "Rating Kepuasan" },
                { value: "24/7", label: "Layanan Support" },
              ].map((item) => (
                <div key={item.label} className="text-center p-4 bg-green-light rounded-xl">
                  <p className="text-2xl font-display font-bold text-primary">{item.value}</p>
                  <p className="text-muted-foreground text-sm mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
