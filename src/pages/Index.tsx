import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PackageShowcase from "@/components/PackageShowcase";
import RecommendationCTA from "@/components/RecommendationCTA";
import ServiceOverview from "@/components/ServiceOverview";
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
      <RecommendationCTA />
      <ServiceOverview />
      <Testimonials />
      <AboutUs />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
