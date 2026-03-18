import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Bapak Ahmad Syahrul",
    location: "Jakarta",
    text: "Alhamdulillah, perjalanan Umrah bersama Mudah dan Amanah Travel sangat berkesan. Pelayanannya luar biasa, hotelnya dekat sekali dengan Masjidil Haram. Insya Allah akan berangkat lagi bersama keluarga besar.",
    rating: 5,
  },
  {
    name: "Ibu Siti Nurhaliza",
    location: "Bandung",
    text: "Saya sangat puas dengan pelayanan Mudah dan Amanah. Ustadz pembimbingnya sangat sabar dan ilmunya luas. Manasiknya juga sangat membantu. Jazakallahu khairan!",
    rating: 5,
  },
  {
    name: "Bapak Hendra Wijaya",
    location: "Surabaya",
    text: "Sudah 3 kali Umrah bersama Mudah dan Amanah Travel. Konsistensi pelayanan mereka tidak pernah mengecewakan. Recommended untuk siapa saja yang ingin ibadah dengan tenang.",
    rating: 5,
  },
  {
    name: "Ibu Fatimah Az-Zahra",
    location: "Yogyakarta",
    text: "Pengalaman pertama Umrah dan semuanya berjalan sangat lancar. Dari handling bandara sampai pulang, semuanya diurus dengan baik. MasyaAllah!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-gradient-green text-primary-foreground">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold font-semibold mb-2 tracking-wider uppercase text-sm">Testimoni</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Apa Kata Jamaah Kami
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-gold/50 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-primary-foreground/90 leading-relaxed mb-6 font-body">
                "{t.text}"
              </p>
              <div>
                <p className="font-bold font-display text-lg">{t.name}</p>
                <p className="text-primary-foreground/60 text-sm">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
