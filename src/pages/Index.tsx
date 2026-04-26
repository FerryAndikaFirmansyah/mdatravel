import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PackageShowcase from "@/components/PackageShowcase";
import RecommendationSection from "@/components/RecommendationSection";
import ServiceOverview from "@/components/ServiceOverview";
import GallerySection from "@/components/GallerySection";
import BranchesSection from "@/components/BranchesSection";
import PartnersSection from "@/components/PartnersSection";
import Testimonials from "@/components/Testimonials";
import AboutUs from "@/components/AboutUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PackageShowcase />
      <RecommendationSection />
      <ServiceOverview />
      <GallerySection />
      <BranchesSection />
      <PartnersSection />
      <Testimonials />
      <AboutUs />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
