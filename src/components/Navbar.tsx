import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const navLinks = [
  { href: "#hero", label: "Beranda" },
  { href: "#packages", label: "Paket" },
  { href: "#rekomendasi", label: "Rekomendasi" },
  { href: "#galeri", label: "Galeri" },
  { href: "#cabang", label: "Cabang" },
  { href: "#partners", label: "Partner" },
  { href: "#contact", label: "Kontak" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Mudah & Amanah Travel logo"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg md:text-xl font-display font-bold text-primary">
              Mudah & Amanah
            </span>
            <span className="text-[10px] md:text-xs text-muted-foreground font-body uppercase tracking-wider">
              Umrah Travel
            </span>
          </div>
        </a>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-accent after:w-0 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden lg:inline-flex bg-gradient-gold text-foreground font-semibold text-sm px-5 py-2.5 rounded-lg shadow-gold hover:shadow-lg transition-all duration-300 hover:scale-105"
        >
          Daftar Sekarang
        </a>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-background border-b border-border"
          >
            <ul className="flex flex-col gap-2 px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block mt-2 text-center bg-gradient-gold text-foreground font-semibold py-2.5 rounded-lg"
                >
                  Daftar Sekarang
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
