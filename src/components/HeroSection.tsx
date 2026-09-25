import { motion } from "framer-motion";
import heroImage from "@/assets/hero-mecca.jpg";
import { ArrowRight, Star } from "lucide-react";

const stats = [
  { number: "5+", label: "Year Experience" },
  { number: "1000+", label: "Happy Customers" },
  { number: "100%", label: "Trusted" },
];

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Masjidil Haram, Makkah saat golden hour"
          className="w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f14]/90 via-[#0a1f14]/70 to-[#0a1f14]/40" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f14]/60 via-transparent to-[#0a1f14]/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />

      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-28 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* =========================
              LEFT CONTENT
          ========================== */}
          <div className="max-w-xl">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Star
                size={14}
                className="text-gold fill-gold shrink-0"
              />

              <span>Specialist Umrah & Hajj Travel</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.15] mb-6"
            >
              Your Unforgettable And Memorable{" "}
              <span className="text-gradient-gold">Umrah & Hajj</span>{" "}
              Experience
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 font-body max-w-md"
            >
              A comfortable journey to Umrah, accompanied by trusted service every step of the way
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#packages"
                className="group inline-flex items-center justify-center gap-2.5 bg-gradient-gold text-foreground font-semibold px-7 py-3.5 rounded-xl text-base shadow-gold hover:shadow-xl transition-all duration-300 hover:scale-[1.03]"
              >
                Explore Umrah Packages

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#rekomendasi"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/25 text-white font-semibold px-7 py-3.5 rounded-xl text-base hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
              >
                Find Your Packages
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-x-8 gap-y-5 mt-12 pt-8 border-t border-white/10"
            >
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="text-left min-w-[100px]"
                >
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.7 + i * 0.1,
                      type: "spring",
                    }}
                    className="text-2xl md:text-3xl font-display font-bold text-gold"
                  >
                    {stat.number}
                  </motion.p>

                  <p className="text-white/55 text-xs md:text-sm mt-0.5 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* =========================
              RIGHT VISUAL
          ========================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center overflow-visible"
          >
            <div className="relative w-[420px] h-[480px]">

              {/* Main image */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl animate-float">
                <img
                  src={heroImage}
                  alt="Perjalanan Umrah MDA Travel"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f14]/50 via-transparent to-transparent" />
              </div>

              {/* =========================
                  TOP FLOATING BADGE
              ========================== */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="
                  absolute
                  -left-6
                  xl:-left-10
                  top-16
                  z-20
                  min-w-[170px]
                  bg-white/95
                  backdrop-blur-md
                  rounded-2xl
                  px-5
                  py-3.5
                  shadow-elevated
                "
              >
                <p className="text-xs text-muted-foreground font-medium whitespace-nowrap">
                  Trusted by
                </p>

                <p className="text-xl font-display font-bold text-primary whitespace-nowrap">
                  1000+ Jamaah
                </p>
              </motion.div>

              {/* =========================
                  BOTTOM FLOATING BADGE
              ========================== */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="
                  absolute
                  -right-4
                  xl:-right-8
                  bottom-16
                  z-20
                  min-w-[190px]
                  bg-white/95
                  backdrop-blur-md
                  rounded-2xl
                  px-5
                  py-3.5
                  shadow-elevated
                "
              >
                <div className="flex items-center gap-2">

                  <div className="flex -space-x-1.5 shrink-0">
                    {[0, 1, 2, 3, 4].map((j) => (
                      <Star
                        key={j}
                        size={14}
                        className="fill-gold text-gold"
                      />
                    ))}
                  </div>

                  <span className="text-sm font-bold text-foreground whitespace-nowrap">
                    4.9/5
                  </span>
                </div>

                <p className="text-xs text-muted-foreground mt-0.5 font-medium whitespace-nowrap">
                  Customer Satisfaction
                </p>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* =========================
          BOTTOM CURVE
      ========================== */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[60px] md:h-[80px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80V40C240 10 480 0 720 10C960 20 1200 50 1440 40V80H0Z"
            fill="hsl(60 20% 97%)"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;