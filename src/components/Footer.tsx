import * as React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Send,
  Youtube,
} from "lucide-react";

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
    { label: "Home", href: "#home" },
    { label: "Umrah Packages", href: "#packages" },
    { label: "Our Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ];

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Can be connected to a newsletter API in the future.
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-primary-foreground/10 bg-green-dark text-primary-foreground">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative mx-auto px-4 py-14 md:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="mb-4 font-display text-2xl font-bold tracking-tight">
              MDA Wisata Travelindo
            </h2>

            <p className="mb-6 max-w-sm text-sm leading-relaxed text-primary-foreground/65">
              A trusted Umrah travel provider dedicated to creating a
              comfortable, secure, and meaningful journey for every pilgrim.
            </p>

            {/* Newsletter */}
            <form
              onSubmit={handleSubscribe}
              className="relative max-w-sm"
            >
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                className="h-11 border-primary-foreground/20 bg-primary-foreground/10 pr-12 text-primary-foreground placeholder:text-primary-foreground/45 backdrop-blur-sm"
              />

              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-9 w-9 rounded-full bg-gold text-green-dark transition-transform hover:scale-105 hover:bg-gold/90"
              >
                <Send className="h-4 w-4" />

                <span className="sr-only">
                  Subscribe to our newsletter
                </span>
              </Button>
            </form>

            <p className="mt-3 text-xs text-primary-foreground/40">
              Stay updated with our latest Umrah packages and travel
              information.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="mb-5 font-display text-lg font-semibold">
              Quick Links
            </h3>

            <nav className="space-y-3 text-sm">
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

          {/* Legal & Contact */}
          <div>
            <h3 className="mb-5 font-display text-lg font-semibold">
              Legal & Contact
            </h3>

            <div className="space-y-3 text-sm text-primary-foreground/60">
              {/* Replace with MDA Travel's official information */}
              <p>
                Ministry of Religious Affairs License:
                <br />
                No. 123/2014
              </p>

              <p>
                Officially Registered PPIU
              </p>

              <p>
                AMPHURI Member
              </p>

              <div className="pt-3">
                <p className="mb-1 text-primary-foreground/80">
                  WhatsApp
                </p>

                <a
                  href="https://wa.me/6281220004273"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  +62 812-2000-4273
                </a>
              </div>

              <div>
                <p className="mb-1 text-primary-foreground/80">
                  Email
                </p>

                <a
                  href="mailto:info@mudahamanahtravel.com"
                  className="transition-colors hover:text-gold"
                >
                  info@mudahamanahtravel.com
                </a>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-5 font-display text-lg font-semibold">
              Follow Us
            </h3>

            <p className="mb-5 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              Follow our journey and stay connected with the latest Umrah
              packages, travel updates, and activities from Mudah & Amanah
              Travel.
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
                        aria-label="Instagram"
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
                        target="_blank"
                        rel="noopener noreferrer"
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
                        target="_blank"
                        rel="noopener noreferrer"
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
                        target="_blank"
                        rel="noopener noreferrer"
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
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 text-center md:flex-row">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} Mudah & Amanah Travel. All rights
            reserved.
          </p>

          <nav className="flex gap-5 text-sm text-primary-foreground/40">
            <a
              href="#"
              className="transition-colors hover:text-gold"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="transition-colors hover:text-gold"
            >
              Terms & Conditions
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;