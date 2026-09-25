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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Testimonials
          </p>

          <h2 className="font-display text-4xl font-bold md:text-5xl">
            What Our Customer Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/65 md:text-base">
            Hear from pilgrims who have entrusted their Umrah journey
            to Mudah & Amanah Travel and experienced our service
            firsthand.
          </p>
        </motion.div>

        {/* Stagger Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-6xl"
        >
          <StaggerTestimonials />
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;