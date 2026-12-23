import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CustomerStatusSection from "@/components/CustomerStatusSection";
import RecommendationSection from "@/components/RecommendationSection";
import ServiceOverview from "@/components/ServiceOverview";
import GallerySection from "@/components/GallerySection";
import PartnersSection from "@/components/PartnersSection";
import Testimonials from "@/components/Testimonials";
import AboutUs from "@/components/AboutUs";
import FAQSection from "@/components/FAQSection.tsx"
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer"
import PackagesSection from "@/components/PackageSection";
import { trackWebsiteActivity } from "@/lib/api";

const Index = () => {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const visitedKey = "mda_home_tracked";
    if (!sessionStorage.getItem(visitedKey)) {
      sessionStorage.setItem(visitedKey, "1");
      trackWebsiteActivity({
        kategori: "umum",
        aksi: "Kunjungan Halaman Utama",
        deskripsi: "Pengunjung membuka halaman beranda MDA Wisata Travelindo.",
      });
    }
  }, []);

  useEffect(() => {
    const state = location.state as { scrollToStatus?: boolean } | null;
    if (state?.scrollToStatus || location.hash === "#status-pendaftaran") {
      setTimeout(() => {
        document
          .getElementById("status-pendaftaran")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-[#294236] via-[#B4935A] to-[#A3AD98]"
      />
      <Navbar />
      <HeroSection />
      <CustomerStatusSection />
      <RecommendationSection />
      <PackagesSection />
      <GallerySection />
      <AboutUs />
      <ServiceOverview />
      <PartnersSection />
      <Testimonials />
      <FAQSection />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
