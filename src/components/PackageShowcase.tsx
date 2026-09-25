import { motion } from "framer-motion";
import { Mountain, Star, Crown } from "lucide-react";

import { TravelCard } from "@/components/ui/galery-card";
import { FeatureCard } from "@/components/ui/feature-card";

const packages = [
  {
    name: "Economy Package",
    price: "25.000.000",
    duration: "9 Days",
    hotel: "3-Star Hotel",
    category: "regular",
    popular: false,
    features: [
      "Round-trip flight ticket",
      "Hotel near Masjidil Haram",
      "3 meals daily (catering)",
      "Umrah visa",
      "Manasik guidance",
      "Experienced Mutawwif",
      "Complete Umrah equipment",
    ],
  },
  {
    name: "Premium Package",
    price: "35.000.000",
    duration: "12 Days",
    hotel: "5-Star Hotel",
    category: "premium",
    popular: true,
    features: [
      "Round-trip flight ticket (direct flight)",
      "5-star hotel near Haram",
      "3 meals daily (hotel buffet)",
      "Umrah visa",
      "Intensive manasik guidance",
      "Religious guide",
      "Makkah & Madinah city tour",
      "Airport handling & porter",
      "Complete Umrah equipment",
    ],
  },
  {
    name: "VIP Package",
    price: "55.000.000",
    duration: "14 Days",
    hotel: "5-Star+ Hotel",
    category: "vip",
    popular: false,
    features: [
      "Round-trip flight ticket (business class)",
      "Suite room with Ka'bah view",
      "Premium all-inclusive meals",
      "Priority Umrah visa",
      "Private manasik guidance",
      "Private religious guide",
      "Complete city tour",
      "Laundry service",
      "Premium travel insurance",
      "Exclusive souvenirs",
    ],
  },
];

const travelCategories = [
  {
    id: "regular",
    title: "Regular Umrah",
    location: "Affordable & comfortable journey",
    overview:
      "A complete Umrah journey designed for those who value comfort and essential services while maintaining an affordable budget.",
    price: 25,
    pricePeriod: "Starting from",
    imageUrl: "/images/packages/reguler-umrah.jpg",
    imageAlt: "Regular Umrah journey",
    icon: <Mountain className="h-6 w-6 text-white/90" />,
  },
  {
    id: "premium",
    title: "Premium Umrah",
    location: "Enhanced comfort & services",
    overview:
      "Enjoy a more comfortable Umrah journey with premium hotels and enhanced services designed to provide a memorable worship experience.",
    price: 35,
    pricePeriod: "Starting from",
    imageUrl: "/images/packages/premium-umrah.jpg",
    imageAlt: "Premium Umrah journey",
    icon: <Star className="h-6 w-6 text-gold" />,
  },
  {
    id: "vip",
    title: "VIP Umrah",
    location: "Exclusive & personalized experience",
    overview:
      "Experience an exclusive Umrah journey with premium facilities, personalized services, and maximum comfort throughout your trip.",
    price: 55,
    pricePeriod: "Starting from",
    imageUrl: "/images/packages/vip-umrah.jpg",
    imageAlt: "VIP Umrah journey",
    icon: <Crown className="h-6 w-6 text-gold" />,
  },
];

const PackageShowcase = () => {
  return (
    <section
      id="packages"
      className="bg-green-light py-24"
    >
      <div className="container mx-auto px-4">

        {/* =========================
            SECTION HEADER
        ========================== */}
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
          transition={{
            duration: 0.5,
          }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
            Our Travel Packages
          </p>

          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            Find Your Perfect Umrah Journey
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Explore our Umrah travel options and choose the journey
            that best suits your needs, comfort, and budget.
          </p>
        </motion.div>

        {/* =========================
            TRAVEL CATEGORY CARDS
        ========================== */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="grid gap-6 md:grid-cols-3"
        >
          {travelCategories.map((category) => (
            <TravelCard
              key={category.id}
              imageUrl={category.imageUrl}
              imageAlt={category.imageAlt}
              logo={category.icon}
              title={category.title}
              location={category.location}
              overview={category.overview}
              price={category.price}
              pricePeriod={category.pricePeriod}
              onBookNow={() => {
                document
                  .getElementById("package-results")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
            />
          ))}
        </motion.div>

        {/* =========================
            PACKAGE RESULT
        ========================== */}
        <motion.div
          id="package-results"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mt-24 scroll-mt-20"
        >

          {/* Result Header */}
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
              Available Packages
            </p>

            <h3 className="font-display text-4xl font-bold text-foreground md:text-5xl">
              Choose Your Umrah Package
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Discover our available packages and find the right
              option for your unforgettable Umrah experience.
            </p>
          </div>

          {/* =========================
              FEATURE CARDS
          ========================== */}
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
            transition={{
              duration: 0.5,
            }}
            className="mx-auto flex max-w-6xl flex-wrap justify-center gap-8"
          >
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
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
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="w-700 max-w-sm"
              >
                <FeatureCard
                  title={pkg.name}
                  description={`${pkg.duration} • ${pkg.hotel}`}
                  price={pkg.price}
                  items={pkg.features}
                  buttonText="Choose Package"
                  popular={pkg.popular}
                  glowColor={
                    pkg.popular
                      ? "gold"
                      : "emerald"
                  }
                />
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default PackageShowcase;