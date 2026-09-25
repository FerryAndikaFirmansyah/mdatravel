import logo from "@/assets/logo.png";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#rekomendasi", label: "Recommendation" },
  { href: "#packages", label: "Packages" },
  { href: "#galeri", label: "Gallery" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Track active section
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-[0_1px_20px_-4px_rgba(0,0,0,0.08)] border-b border-border/50"
        : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src={logo}
              alt="Mudah & Amanah Travel logo"
              width={44}
              height={44}
              className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={`text-lg md:text-xl font-display font-bold transition-colors duration-500 ${scrolled ? "text-primary" : "text-white"
                }`}
            >
              MDA Wisata Travelindo
            </span>
            <span
              className={`text-[10px] md:text-xs font-body uppercase tracking-[0.2em] transition-colors duration-500 ${scrolled ? "text-muted-foreground" : "text-white/70"
                }`}
            >
              Umrah Travel
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-medium px-3.5 py-2 rounded-lg transition-all duration-300
                  ${activeSection === link.href
                    ? scrolled
                      ? "text-primary bg-primary/5"
                      : "text-white bg-white/15"
                    : scrolled
                      ? "text-foreground/70 hover:text-primary hover:bg-primary/5"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full ${scrolled ? "bg-primary" : "bg-gold"
                      }`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Right */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+6281234567890"
            className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-foreground/70 hover:text-primary" : "text-white/80 hover:text-white"
              }`}
          >
            <Phone size={15} />
            <span className="hidden xl:inline">+62 812-3456-7890</span>
          </a>

          <div className={`w-px h-5 ${scrolled ? "bg-border" : "bg-white/20"}`} />

          <Link
            to="/login"
            className={`text-sm font-semibold px-3 py-1.5 rounded-lg transition-all duration-300 ${scrolled
              ? "text-primary hover:bg-primary/5"
              : "text-white hover:bg-white/10"
              }`}
          >
            Login
          </Link>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-gold text-foreground font-semibold text-sm px-5 py-2.5 rounded-xl shadow-gold hover:shadow-lg transition-all duration-300 hover:scale-[1.03]"
          >
            Contact CS
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${scrolled
            ? "text-foreground hover:bg-muted"
            : "text-white hover:bg-white/10"
            }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-white/98 backdrop-blur-xl border-b border-border"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${activeSection === link.href
                      ? "text-primary bg-primary/5"
                      : "text-foreground/70 hover:text-primary hover:bg-primary/5"
                      }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-3 border-t border-border mt-2 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-center border border-primary text-primary font-semibold py-2.5 rounded-xl text-sm hover:bg-primary/5 transition-colors"
                >
                  Login
                </Link>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-gradient-gold text-foreground font-semibold py-2.5 rounded-xl text-sm shadow-gold"
                >
                  Contact CS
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
