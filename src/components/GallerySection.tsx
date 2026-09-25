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
    tag: "#SacredJourney",
    titleLine1: "TAWAF",
    titleLine2: "MASJIDIL HARAM",
    desc: "A meaningful spiritual journey as our pilgrims perform Tawaf at the Holy Mosque.",
    img: g1,
    ctaText: "View Moment",
  },

  {
    tag: "#Madinah",
    titleLine1: "MASJID NABAWI",
    titleLine2: "TOGETHER",
    desc: "Beautiful moments shared by our pilgrims during their visit to the Prophet's Mosque.",
    img: g2,
    ctaText: "View Moment",
  },

  {
    tag: "#SpiritualJourney",
    titleLine1: "PRAYER",
    titleLine2: "IN HARAM",
    desc: "A peaceful moment of worship and togetherness in the heart of Makkah.",
    img: g3,
    ctaText: "View Moment",
  },

  {
    tag: "#Departure",
    titleLine1: "BEGINNING",
    titleLine2: "THE JOURNEY",
    desc: "The journey begins as our pilgrims depart from Soekarno-Hatta International Airport.",
    img: g4,
    ctaText: "View Moment",
  },

  {
    tag: "#Preparation",
    titleLine1: "UMRAH",
    titleLine2: "GUIDANCE",
    desc: "Preparing our pilgrims through practical guidance and meaningful Umrah preparation.",
    img: g5,
    ctaText: "View Moment",
  },

  {
    tag: "#Exploration",
    titleLine1: "HOLY SITES",
    titleLine2: "& HERITAGE",
    desc: "Exploring historical and meaningful places across Makkah and Madinah.",
    img: g6,
    ctaText: "View Moment",
  },
];

const GallerySection = () => {
  const handleGalleryClick = (
    item: CarouselItem
  ) => {
    console.log(
      "Selected gallery:",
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
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
            Gallery
          </p>

          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            Moments of Our Spiritual Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Take a glimpse into the meaningful moments
            shared by our pilgrims throughout their
            Umrah journey with Mudah & Amanah Travel.
          </p>
        </motion.div>
      </div>

      {/* 3D Gallery */}
      <CoverFlowCarousel
        items={galleryItems}
        sectionLabel="MOMENTS FROM THE HOLY LAND"
        autoplay={true}
        autoplayDelay={5000}
        onCtaClick={handleGalleryClick}
      />
    </section>
  );
};

export default GallerySection;