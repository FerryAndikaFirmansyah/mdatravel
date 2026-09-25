import { MarqueeLogoScroller } from "@/components/ui/marquee-logo-scroller";
import { partners } from "@/data/partners";

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4 border overflow-hidden">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">
            Our Partner
          </p>

          <h2 className="text-4xl md:text-4xl font-display font-bold text-foreground">
            Working with Best Partner
          </h2>

          <p className="text-muted-foreground mt-4">
            We work together with various trusted brands and partners
            to provide the best service in your Umrah journey.
          </p>
        </div>

        {/* Partner Logo Marquee */}
        <div className="max-w-5xl mx-auto">
          <MarqueeLogoScroller
            title="Partner"
            description="Trusted and supported by various brands and reliable partners."
            logos={partners}
            speed="normal"
          />
        </div>

      </div>
    </section>
  );
};

export default PartnersSection;