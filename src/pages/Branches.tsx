import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { branches } from "@/data/branches";
import { MapPin, Phone, Mail, Clock, User } from "lucide-react";

const BranchesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16 bg-green-light/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Cabang Kami</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Kantor Cabang di Seluruh Indonesia
            </h1>
            <p className="text-muted-foreground mt-4">
              Kunjungi kantor cabang terdekat untuk konsultasi langsung dengan tim ahli kami.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {branches.map((branch, i) => (
              <motion.article
                key={branch.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="bg-gradient-green text-primary-foreground p-3 rounded-xl">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-foreground">{branch.city}</h2>
                    <p className="text-xs text-accent font-semibold uppercase tracking-wider">Cabang Resmi</p>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <span>{branch.address}</span>
                  </li>
                  <li className="flex gap-2">
                    <Phone size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <a href={`tel:${branch.phone}`} className="hover:text-primary">{branch.phone}</a>
                  </li>
                  <li className="flex gap-2">
                    <Mail size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <a href={`mailto:${branch.email}`} className="hover:text-primary">{branch.email}</a>
                  </li>
                  <li className="flex gap-2">
                    <Clock size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <span>{branch.hours}</span>
                  </li>
                  <li className="flex gap-2">
                    <User size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <span>Kepala Cabang: {branch.manager}</span>
                  </li>
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BranchesPage;
