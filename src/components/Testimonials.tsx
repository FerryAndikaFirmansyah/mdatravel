import { motion } from "framer-motion";
import { StaggerTestimonials } from "@/components/ui/testimonial";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-gradient-green py-24 text-primary-foreground"
    >
      <div className="container mx-auto px-4">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 text-center"
        >
          <p className="mb-2 font-ui text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Testimoni Pelanggan
          </p>

          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Apa Kata Pelanggan Kami
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-primary-foreground/65 md:text-base">
            Dengarkan cerita dari para jamaah yang telah mempercayakan perjalanan ibadah umrah mereka
            kepada Mudah & Amanah Travel dan merasakan langsung pelayanan kami.
          </p>
        </motion.div>

        {/* Stagger Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
          className="mx-auto max-w-6xl"
        >
          <StaggerTestimonials />
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;