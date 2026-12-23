
"use client";

import { motion } from "framer-motion";

import {
  CoverFlowCarousel,
  CarouselItem,
} from "@/components/ui/gallery";

import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const galleryItems: CarouselItem[] = [
  {
    tag: "#PerjalananIbadah",
    titleLine1: "TAWAF",
    titleLine2: "MASJIDIL HARAM",
    desc: "Momen penuh makna saat jamaah menunaikan ibadah tawaf mengelilingi Ka'bah di Masjidil Haram.",
    img: g1,
    ctaText: "Lihat Momen",
  },

  {
    tag: "#KotaMadinah",
    titleLine1: "MASJID NABAWI",
    titleLine2: "BERSAMA",
    desc: "Momen kebersamaan jamaah saat mengunjungi Masjid Nabawi, salah satu tempat paling istimewa bagi umat Islam.",
    img: g2,
    ctaText: "Lihat Momen",
  },

  {
    tag: "#IbadahUmrah",
    titleLine1: "BERDOA",
    titleLine2: "DI TANAH SUCI",
    desc: "Menghadirkan ketenangan dan kekhusyukan dalam setiap doa dan ibadah di Tanah Suci.",
    img: g3,
    ctaText: "Lihat Momen",
  },

  {
    tag: "#Keberangkatan",
    titleLine1: "AWAL",
    titleLine2: "PERJALANAN",
    desc: "Langkah pertama menuju perjalanan ibadah yang penuh makna, dimulai dari Bandara Internasional Soekarno-Hatta.",
    img: g4,
    ctaText: "Lihat Momen",
  },

  {
    tag: "#PersiapanUmrah",
    titleLine1: "BIMBINGAN",
    titleLine2: "MANASIK UMRAH",
    desc: "Mempersiapkan jamaah melalui pembekalan dan bimbingan manasik agar lebih siap menjalankan ibadah umrah.",
    img: g5,
    ctaText: "Lihat Momen",
  },

  {
    tag: "#WisataReligi",
    titleLine1: "JEJAK",
    titleLine2: "SEJARAH ISLAM",
    desc: "Mengunjungi tempat-tempat bersejarah yang memiliki nilai dan makna dalam perjalanan Islam di Makkah dan Madinah.",
    img: g6,
    ctaText: "Lihat Momen",
  },
];

const GallerySection = () => {
  const handleGalleryClick = (
    item: CarouselItem
  ) => {
    console.log(
      "Galeri dipilih:",
      item.titleLine1
    );
  };

  return (
    <section
      id="galeri"
      className="relative overflow-hidden bg-background"
    >
      {/* Intro */}
      <div className="container mx-auto px-4 pt-20 pb-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-2 font-ui text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Galeri Kami
          </p>

          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            Abadikan Momen Ibadah Anda
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-body text-muted-foreground">
            Saksikan berbagai momen berharga dan penuh makna
            yang dilalui para jamaah bersama MDA Wisata
            Travelindo dalam perjalanan ibadah umrah di Tanah Suci.
          </p>
        </motion.div>
      </div>

      {/* 3D Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <CoverFlowCarousel
          items={galleryItems}
          sectionLabel="MOMEN BERHARGA DARI TANAH SUCI"
          autoplay={true}
          autoplayDelay={5000}
          onCtaClick={handleGalleryClick}
        />
      </motion.div>
    </section>
  );
};

export default GallerySection;
