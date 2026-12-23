"use client";

import AnimatedHero from "@/components/ui/animated-hero";
import heroImage from "@/assets/hero-mecca.jpg";

const HeroSection = () => {
  // Scroll menuju daftar paket Umrah
  const handlePackagesClick = () => {
    document.getElementById("packages")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Konsultasi melalui WhatsApp
  const handleContactClick = () => {
    const message =
      "Assalamualaikum MDA Travel, saya ingin konsultasi mengenai paket Umrah.";

    const whatsappUrl = `https://wa.me/6282220020063?text=${encodeURIComponent(
      message
    )}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <AnimatedHero
      backgroundImageUrl={heroImage}
      eyebrow="YOUR SPIRITUAL JOURNEY STARTS HERE"
      title="Your Unforgettable And Memorable Umrah Experience"
      description="Perjalanan nyaman menuju Baitullah, didampingi pelayanan terpercaya di setiap langkah."
      ctaButton={{
        text: "Lihat Paket Umrah",
        onClick: handlePackagesClick,
      }}
      secondaryCta={{
        text: "Konsultasi Gratis",
        onClick: handleContactClick,
      }}
    />
  );
};

export default HeroSection;