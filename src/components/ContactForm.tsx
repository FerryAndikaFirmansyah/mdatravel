import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    package: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const waMessage = `Assalamualaikum, saya ${formData.name} ingin konsultasi tentang ${formData.package || "paket Umrah"}.\n\nEmail: ${formData.email}\nPesan: ${formData.message}`;

    window.open(
      `https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`,
      "_blank"
    );
  };

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">
            Start Your Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Ready to Begin Your Umrah Journey?
          </h2>

          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Have questions or need help choosing the right package? Talk to
            our team for a free consultation and personalized assistance.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-2xl p-8 shadow-lg border border-border space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Full Name
              </label>

              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  WhatsApp Number
                </label>

                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Email Address
                </label>

                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Preferred Package
              </label>

              <select
                value={formData.package}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    package: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
              >
                <option value="">Select a package</option>
                <option value="Paket Hemat">
                  Economy Package - Rp 25.000.000
                </option>
                <option value="Paket Premium">
                  Premium Package - Rp 35.000.000
                </option>
                <option value="Paket VIP">
                  VIP Package - Rp 55.000.000
                </option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Your Message
              </label>

              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all resize-none"
                placeholder="Tell us how we can help you..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-gold text-foreground font-bold py-3.5 rounded-lg shadow-gold hover:shadow-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 text-lg"
            >
              <Send size={18} />
              Chat with Us on WhatsApp
            </button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-8"
          >
            {[
              {
                icon: Phone,
                label: "Phone / WhatsApp",
                value: "+62 812-2000-4273",
                href: "tel:+6281220004273",
              },
              {
                icon: Mail,
                label: "Email",
                value: "info@mudahdanamanah.com",
                href: "mailto:info@mudahdanamanah.com",
              },
              {
                icon: MapPin,
                label: "Our Office",
                value: "WTC Matahari Ruko Jl.Raya Serpong No.906",
                href: "#",
              },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="flex items-start gap-5 group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-gradient-gold group-hover:shadow-gold transition-all duration-300 flex-shrink-0">
                  <contact.icon className="w-6 h-6 text-primary group-hover:text-foreground transition-colors" />
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    {contact.label}
                  </p>

                  <p className="text-foreground font-semibold mt-0.5">
                    {contact.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Operating Hours */}
            <div className="bg-gradient-green rounded-2xl p-8 text-primary-foreground mt-4">
              <h3 className="font-display text-2xl font-bold mb-2">
                Our Service Hours
              </h3>

              <div className="space-y-2 text-primary-foreground/80 text-sm">
                <p>Monday – Friday: 08:00 – 17:00 WIB</p>
                <p>Saturday: 08:00 – 15:00 WIB</p>
                <p>Sunday & Public Holidays: Closed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;