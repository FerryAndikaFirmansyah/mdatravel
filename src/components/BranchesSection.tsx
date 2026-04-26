import { motion } from "framer-motion";
import { branches } from "@/data/branches";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const BranchesSection = () => {
  return (
    <section id="cabang" className="py-20 bg-green-light/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-accent font-semibold mb-2 tracking-wider uppercase text-sm">Cabang Kami</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Kantor Cabang di Seluruh Indonesia
          </h2>
          <p className="text-muted-foreground mt-4">
            Kunjungi kantor cabang terdekat. Klik foto untuk membuka lokasi di Google Maps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {branches.map((branch, i) => (
            <motion.article
              key={branch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[4/3] overflow-hidden group"
                aria-label={`Buka lokasi cabang ${branch.city} di Google Maps`}
              >
                <img
                  src={branch.image}
                  alt={`Kantor cabang Mudah & Amanah Travel ${branch.city}`}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent opacity-90" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-display font-bold text-background">{branch.city}</h3>
                    <p className="text-[10px] text-background/90 uppercase tracking-wider font-semibold">
                      Cabang Resmi
                    </p>
                  </div>
                  <span className="bg-background/95 text-primary text-xs font-semibold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 shadow-md">
                    <MapPin size={12} /> Maps <ExternalLink size={10} />
                  </span>
                </div>
              </a>

              <div className="p-5 flex-1 flex flex-col">
                <ul className="space-y-2.5 text-sm text-muted-foreground flex-1">
                  <li className="flex gap-2">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <span>{branch.address}</span>
                  </li>
                  <li className="flex gap-2">
                    <Phone size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <a href={`tel:${branch.phone}`} className="hover:text-primary">
                      {branch.phone}
                    </a>
                  </li>
                  <li className="flex gap-2">
                    <Clock size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <span>{branch.hours}</span>
                  </li>
                </ul>

                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-gradient-green text-primary-foreground font-semibold text-sm py-2.5 rounded-lg shadow-green hover:scale-[1.02] transition-transform"
                >
                  <MapPin size={16} /> Lihat di Google Maps
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchesSection;
