import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const items = [
  { src: g1, title: "Tawaf di Masjidil Haram", caption: "Keberangkatan jamaah Maret 2025" },
  { src: g2, title: "Foto Bersama di Masjid Nabawi", caption: "Grup keluarga Bandung" },
  { src: g3, title: "Sholat Berjamaah di Haram", caption: "Jamaah Premium Februari 2025" },
  { src: g4, title: "Keberangkatan dari Soekarno-Hatta", caption: "Bersama maskapai mitra" },
  { src: g5, title: "Manasik Umrah", caption: "Bimbingan intensif sebelum berangkat" },
  { src: g6, title: "Ziarah Tempat Bersejarah", caption: "City tour Makkah & Madinah" },
];

const GalleryPage = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Galeri Kegiatan</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Momen Spiritual Jamaah Kami
            </h1>
            <p className="text-muted-foreground mt-4">
              Dokumentasi perjalanan ibadah jamaah Mudah & Amanah Travel ke Tanah Suci.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {items.map((item, i) => (
              <motion.button
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setOpen(i)}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 aspect-[4/3] text-left"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-background">
                    <h3 className="font-display font-bold">{item.title}</h3>
                    <p className="text-xs opacity-90">{item.caption}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </main>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 text-background p-2"
            aria-label="Tutup"
          >
            <X size={32} />
          </button>
          <figure className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={items[open].src} alt={items[open].title} className="w-full rounded-xl" />
            <figcaption className="text-background text-center mt-4">
              <h3 className="font-display font-bold text-xl">{items[open].title}</h3>
              <p className="opacity-80">{items[open].caption}</p>
            </figcaption>
          </figure>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default GalleryPage;
