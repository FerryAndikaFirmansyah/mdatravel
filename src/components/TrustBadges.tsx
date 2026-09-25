import { motion } from "framer-motion";
import { Shield, HeadphonesIcon, Lock, Award } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "Officially Licensed",
    desc: "Registered with the Indonesian Ministry of Religious Affairs as a licensed Umrah travel provider.",
    color: "from-emerald-500/10 to-emerald-600/5",
    iconColor: "text-emerald-600",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Assistance",
    desc: "Dedicated guidance and customer support whenever you need it, throughout your journey.",
    color: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-600",
  },
  {
    icon: Lock,
    title: "Secure & Reliable",
    desc: "Your personal information and payment details are handled with care and security.",
    color: "from-amber-500/10 to-amber-600/5",
    iconColor: "text-amber-600",
  },
  {
    icon: Award,
    title: "Curated Packages",
    desc: "Carefully selected Umrah packages designed for a comfortable and meaningful journey.",
    color: "from-violet-500/10 to-violet-600/5",
    iconColor: "text-violet-600",
  },
];

const TrustBadges = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-white rounded-2xl p-5 md:p-6 border border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-400 overflow-hidden"
            >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${badge.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative">
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center mb-3.5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <badge.icon
                    className={`w-5 h-5 ${badge.iconColor}`}
                    strokeWidth={2}
                  />
                </div>

                <h3 className="text-sm md:text-base font-bold text-foreground mb-1 font-display">
                  {badge.title}
                </h3>

                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {badge.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;