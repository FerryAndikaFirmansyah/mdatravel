
import { motion } from "framer-motion";
import { MarqueeLogoScroller } from "@/components/ui/marquee-logo-scroller";
import { partners } from "@/data/partners";

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4 border overflow-hidden">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="mb-2 font-ui text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Mitra Kami
          </p>

          <h2 className="text-4xl md:text-4xl font-display font-bold text-foreground">
            Bersama Mitra Terpercaya
          </h2>

          <p className="mt-4 font-body text-muted-foreground">
            Kami menjalin kerja sama dengan berbagai mitra dan penyedia layanan
            terpercaya untuk mendukung kenyamanan perjalanan ibadah umrah Anda.
          </p>
        </motion.div>

        {/* Partner Logo Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <MarqueeLogoScroller
            title="Mitra Perjalanan Kami"
            description="Didukung oleh mitra pilihan untuk memberikan pelayanan perjalanan ibadah yang lebih baik."
            logos={partners}
            speed="normal"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default PartnersSection;
