
import logo from "@/assets/logomda.png";
import { useAuthSession } from "@/lib/auth";
import { AnimatePresence, motion } from "framer-motion";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  Phone,
  UserCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const baseNavLinks = [
  { href: "#hero", label: "Beranda" },
  { href: "#rekomendasi", label: "Rekomendasi" },
  { href: "#packages", label: "Paket" },
  { href: "#galeri", label: "Galeri" },
  { href: "#about", label: "Tentang Kami" },
  { href: "#contact", label: "Kontak" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isCustomer, isAdmin, logout } =
    useAuthSession();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  const navLinks = isCustomer
    ? [
      baseNavLinks[0],
      { href: "#status-pendaftaran", label: "Pendaftaran Saya" },
      ...baseNavLinks.slice(1),
    ]
    : baseNavLinks;

  const userInitial = user?.fullName
    ?.trim()
    .charAt(0)
    .toUpperCase() || "U";

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((link) =>
        link.href.replace("#", "")
      );

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 120) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-[0_1px_20px_-4px_rgba(0,0,0,0.08)] border-b border-border/50"
        : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 group shrink-0"
        >
          <img
            src={logo}
            alt="Mudah & Amanah Travel logo"
            width={44}
            height={44}
            className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-110"
          />

          <div className="flex flex-col leading-tight">
            <span
              className={`text-lg md:text-xl font-display font-bold whitespace-nowrap transition-colors duration-500 ${scrolled ? "text-primary" : "text-white"
                }`}
            >
              MDA Wisata Travelindo
            </span>

            <span
              className={`text-[10px] md:text-xs font-ui font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${scrolled
                ? "text-muted-foreground"
                : "text-white/70"
                }`}
            >
              Umrah Travel
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-1 justify-center min-w-0">
          {navLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className={`relative text-xs xl:text-sm font-medium px-2 xl:px-3 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${activeSection === link.href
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
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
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
            className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${scrolled
              ? "text-foreground/70 hover:text-primary"
              : "text-white/80 hover:text-white"
              }`}
          >
            <Phone size={15} />
            <span className="hidden xl:inline">+62 812-3456-7890</span>
          </a>

          <div
            className={`w-px h-5 ${scrolled ? "bg-border" : "bg-white/20"}`}
          />

          {isAuthenticated && user ? (
            <div className="flex items-center gap-2">
              {isAdmin ? (
                <Link
                  to="/admin/dashboard"
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg transition-all duration-300 ${scrolled
                    ? "text-primary bg-primary/10 hover:bg-primary/15"
                    : "text-white bg-white/15 hover:bg-white/25"
                    }`}
                >
                  <LayoutDashboard size={15} />
                  Dashboard Admin
                </Link>
              ) : (
                <a
                  href="#status-pendaftaran"
                  className={`flex items-center gap-2 max-w-[200px] px-2.5 py-1.5 rounded-xl transition-all duration-300 ${scrolled
                    ? "bg-primary/5 hover:bg-primary/10"
                    : "bg-white/10 hover:bg-white/20"
                    }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${scrolled
                      ? "bg-primary text-white"
                      : "bg-white/20 text-white"
                      }`}
                  >
                    {user.fullName?.trim().charAt(0).toUpperCase()}
                  </div>

                  <div className="flex flex-col min-w-0 text-left leading-tight">
                    <span
                      className={`text-xs font-semibold truncate ${scrolled ? "text-primary" : "text-white"
                        }`}
                    >
                      {user.fullName}
                    </span>
                    <span
                      className={`text-[10px] ${scrolled
                        ? "text-muted-foreground"
                        : "text-white/70"
                        }`}
                    >
                      Jamaah
                    </span>
                  </div>

                  <UserCheck
                    size={14}
                    className={`shrink-0 ${scrolled ? "text-primary" : "text-white/80"
                      }`}
                  />
                </a>
              )}

              <button
                type="button"
                onClick={handleLogout}
                title="Keluar"
                className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all duration-300 ${scrolled
                  ? "text-red-700 hover:bg-red-50"
                  : "text-white/85 hover:bg-white/15"
                  }`}
              >
                <LogOut size={14} />
                Keluar
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className={`text-sm font-semibold px-3 py-1.5 rounded-lg transition-all duration-300 ${scrolled
                ? "text-primary hover:bg-primary/5"
                : "text-white hover:bg-white/10"
                }`}
            >
              Login
            </Link>
          )}

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-gold text-foreground font-semibold text-sm px-5 py-2.5 rounded-xl shadow-gold hover:shadow-lg transition-all duration-300 hover:scale-[1.03]"
          >
            Kontak CS
          </a>
        </div>


        {/* Mobile Toggle */}
        <button
          type="button"
          className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${scrolled
            ? "text-foreground hover:bg-muted"
            : "text-white hover:bg-white/10"
            }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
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
                {isAuthenticated && user ? (
                  <>
                    {/* User Profile - Only After Login */}
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold shrink-0">
                        {user.fullName?.trim().charAt(0).toUpperCase()}
                      </div>

                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold text-primary truncate">
                          {user.fullName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {isAdmin ? "Administrator" : "Jamaah"}
                        </span>
                      </div>
                    </div>

                    {isAdmin ? (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center gap-2 border border-primary bg-primary/10 text-primary font-semibold py-2.5 rounded-xl text-sm"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard Admin
                      </Link>
                    ) : (
                      <a
                        href="#status-pendaftaran"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center gap-2 border border-primary bg-primary/10 text-primary font-semibold py-2.5 rounded-xl text-sm"
                      >
                        <ClipboardList size={16} />
                        Pendaftaran Saya
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 border border-red-300 text-red-700 font-semibold py-2.5 rounded-xl text-sm hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={16} />
                      Keluar
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block text-center border border-primary text-primary font-semibold py-2.5 rounded-xl text-sm hover:bg-primary/5 transition-colors"
                  >
                    Login
                  </Link>
                )}

                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-gradient-gold text-foreground font-semibold py-2.5 rounded-xl text-sm shadow-gold"
                >
                  Kontak CS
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
