import { Facebook, Instagram, Linkedin, Send, Youtube } from "lucide-react";
import * as React from "react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Footer = () => {
  const [email, setEmail] = React.useState("");

  const menuLinks = [
    { label: "Beranda", href: "#home" },
    { label: "Paket Umrah", href: "#packages" },
    { label: "Rekomendasi Paket", href: "#recommendation" },
    { label: "Layanan Kami", href: "#services" },
    { label: "Tentang Kami", href: "#about" },
    { label: "Hubungi Kami", href: "#contact" },
  ];

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      toast({
        title: "Email Belum Diisi",
        description: "Silakan masukkan alamat email yang valid.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Berlangganan Berhasil!",
      description: `Terima kasih, informasi paket Umrah terbaru akan dikirim ke ${email}.`,
    });
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-primary-foreground/10 bg-green-dark text-primary-foreground">
      {/* Dekorasi Latar Belakang */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative mx-auto px-4 py-14 md:px-6 lg:px-8">
        {/* Konten Utama Footer */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Identitas Travel */}
          <div>
            <h2 className="mb-4 font-display text-2xl font-bold tracking-tight">
              MDA Wisata Travelindo
            </h2>

            <p className="mb-6 max-w-sm text-sm leading-relaxed text-primary-foreground/65">
              Temukan perjalanan umrah yang sesuai dengan kebutuhan dan
              anggaran Anda. Kami hadir untuk membantu Anda merencanakan
              perjalanan ibadah dengan lebih mudah, nyaman, dan terarah.
            </p>

            {/* Berlangganan Informasi */}
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Masukkan alamat email Anda"
                aria-label="Alamat email"
                required
                className="h-11 border-primary-foreground/20 bg-primary-foreground/10 pr-12 text-primary-foreground placeholder:text-primary-foreground/45 backdrop-blur-sm"
              />

              <Button
                type="submit"
                size="icon"
                aria-label="Berlangganan informasi"
                className="absolute right-1 top-1 h-9 w-9 rounded-full bg-gold text-green-dark transition-transform hover:scale-105 hover:bg-gold/90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-3 text-xs text-primary-foreground/40">
              Dapatkan informasi terbaru seputar paket umrah dan perjalanan
              ibadah langsung melalui email Anda.
            </p>
          </div>

          {/* Navigasi Website */}
          <div>
            <h3 className="mb-5 font-ui text-base font-semibold uppercase tracking-wider text-[#B4935A]">
              Jelajahi Website
            </h3>

            <nav aria-label="Navigasi footer" className="space-y-3 text-sm">
              {menuLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-primary-foreground/60 transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Legalitas dan Kontak */}
          <div>
            <h3 className="mb-5 font-ui text-base font-semibold uppercase tracking-wider text-[#B4935A]">
              Kontak
            </h3>

            <div className="space-y-3 text-sm text-primary-foreground/60">
              {/* Pastikan informasi legalitas sesuai data resmi perusahaan */}
              {/* <p>
                Izin Penyelenggara Perjalanan Ibadah Umrah (PPIU):
                <br />
                Silakan periksa nomor izin resmi perusahaan.
              </p> */}

              <div className="pt-3">
                <p className="mb-1 text-primary-foreground/80">WhatsApp</p>

                <a
                  href="https://wa.me/6282220020063"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  +62 822-2002-0063
                </a>

                <p className="mt-2 text-xs text-primary-foreground/45">
                  Hubungi kami untuk konsultasi paket dan informasi pendaftaran
                  jamaah.
                </p>
              </div>

              <div>
                <p className="mb-1 text-primary-foreground/80">Email</p>

                <a
                  href="mailto:info@mudahamanahtravel.com"
                  className="transition-colors hover:text-gold"
                >
                  info@mudahamanahtravel.com
                </a>
              </div>
            </div>
          </div>

          {/* Media Sosial */}
          <div>
            <h3 className="mb-5 font-ui text-base font-semibold uppercase tracking-wider text-[#B4935A]">
              Ikuti Perjalanan Kami
            </h3>

            <p className="mb-5 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              Ikuti media sosial kami untuk mendapatkan informasi seputar
              paket umrah, persiapan perjalanan, dan berbagai informasi
              bermanfaat bagi calon jamaah.
            </p>

            <div className="flex gap-3">
              {/* Instagram */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      size="icon"
                      className="rounded-full border-primary-foreground/20 bg-transparent text-primary-foreground transition-all hover:border-gold hover:bg-gold hover:text-green-dark"
                    >
                      <a
                        href="https://www.instagram.com/mdawisata"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram MDA Wisata Travelindo"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                    </Button>
                  </TooltipTrigger>

                  <TooltipContent>
                    <p>Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              {/* Facebook */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      size="icon"
                      className="rounded-full border-primary-foreground/20 bg-transparent text-primary-foreground transition-all hover:border-gold hover:bg-gold hover:text-green-dark"
                    >
                      <a
                        href="#"
                        aria-label="Facebook"
                      >
                        <Facebook className="h-4 w-4" />
                      </a>
                    </Button>
                  </TooltipTrigger>

                  <TooltipContent>
                    <p>Facebook</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              {/* YouTube */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      size="icon"
                      className="rounded-full border-primary-foreground/20 bg-transparent text-primary-foreground transition-all hover:border-gold hover:bg-gold hover:text-green-dark"
                    >
                      <a
                        href="#"
                        aria-label="YouTube"
                      >
                        <Youtube className="h-4 w-4" />
                      </a>
                    </Button>
                  </TooltipTrigger>

                  <TooltipContent>
                    <p>YouTube</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              {/* LinkedIn */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      size="icon"
                      className="rounded-full border-primary-foreground/20 bg-transparent text-primary-foreground transition-all hover:border-gold hover:bg-gold hover:text-green-dark"
                    >
                      <a
                        href="#"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </Button>
                  </TooltipTrigger>

                  <TooltipContent>
                    <p>LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </motion.div>

        {/* Footer Bagian Bawah */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 text-center md:flex-row">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} MDA Wisata Travelindo. Hak cipta
            dilindungi.
          </p>

          <nav
            aria-label="Informasi hukum"
            className="flex gap-5 text-sm text-primary-foreground/40"
          >
            <a href="#" className="transition-colors hover:text-gold">
              Kebijakan Privasi
            </a>

            <a href="#" className="transition-colors hover:text-gold">
              Syarat dan Ketentuan
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;