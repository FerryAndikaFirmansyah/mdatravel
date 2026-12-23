import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { trackWebsiteActivity } from "@/lib/api";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    package: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const waMessage = `Assalamualaikum, saya ingin berkonsultasi mengenai perjalanan umrah.

Nama: ${formData.name}
Nomor WhatsApp: ${formData.phone}
Email: ${formData.email || "-"}
Paket yang diminati: ${formData.package || "Masih ingin mencari rekomendasi paket"}

Pesan:
${formData.message || "Saya ingin mendapatkan informasi lebih lanjut mengenai paket umrah."}`;

    window.open(
      `https://wa.me/6282220020063?text=${encodeURIComponent(waMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );

    trackWebsiteActivity({
      kategori: "umum",
      aksi: "Konsultasi WhatsApp dari Form Kontak",
      deskripsi: `Calon jamaah "${formData.name}" menghubungi CS melalui WhatsApp.`,
    });

    toast({
      title: "Pesan Siap Dikirim!",
      description: "Anda akan diarahkan ke WhatsApp untuk melanjutkan konsultasi bersama tim kami.",
    });
  };

  return (
    <section id="contact" className="bg-cream py-24">
      <div className="container mx-auto px-4">
        {/* Judul Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 font-ui text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Kontak Kami
          </p>

          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            Mari Persiapkan Perjalanan Umrah Anda
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-body text-muted-foreground">
            Masih bingung memilih paket umrah yang tepat? Konsultasikan
            kebutuhan dan anggaran Anda bersama tim kami.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
          {/* Formulir Konsultasi */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 rounded-2xl border border-border bg-card p-8 shadow-lg"
          >
            <div>
              <h3 className="mb-2 font-display text-2xl font-bold text-foreground">
                Konsultasi Paket Umrah
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                Isi formulir berikut agar kami dapat memahami kebutuhan Anda
                sebelum melanjutkan konsultasi melalui WhatsApp.
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Nama Lengkap
              </label>

              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                placeholder="Masukkan nama lengkap Anda"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Nomor WhatsApp
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="Contoh: 081234567890"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Alamat Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="nama@email.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-package"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Paket Umrah yang Diminati
              </label>

              <select
                id="contact-package"
                value={formData.package}
                onChange={(e) =>
                  setFormData({ ...formData, package: e.target.value })
                }
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="">Pilih paket atau minta rekomendasi</option>
                <option value="Paket Hemat - Rp27.999.000">
                  Paket Hemat — Rp27.999.000
                </option>
                <option value="Paket Premium - Rp39.999.000">
                  Paket Premium — Rp39.999.000
                </option>
                <option value="Paket VIP - Rp69.999.000">
                  Paket VIP — Rp69.999.000
                </option>
                <option value="Butuh rekomendasi paket">
                  Saya membutuhkan rekomendasi paket
                </option>
              </select>

              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Belum menentukan pilihan? Pilih opsi rekomendasi agar Anda
                dapat berkonsultasi terlebih dahulu.
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Pertanyaan atau Kebutuhan Anda
              </label>

              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                placeholder="Ceritakan kebutuhan Anda, misalnya anggaran, durasi perjalanan, atau fasilitas yang diinginkan."
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-gold py-3.5 text-lg font-bold text-foreground shadow-gold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
              <Send size={18} />
              Konsultasi via WhatsApp
            </button>

            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              Dengan menekan tombol di atas, Anda akan diarahkan ke WhatsApp
              untuk melanjutkan konsultasi dengan tim kami.
            </p>
          </motion.form>

          {/* Informasi Kontak */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div>
              <h3 className="mb-3 font-display text-2xl font-bold text-foreground">
                Hubungi Tim Kami
              </h3>

              <p className="max-w-lg leading-relaxed text-muted-foreground">
                Kami siap membantu menjawab pertanyaan Anda seputar paket
                umrah, fasilitas perjalanan, persiapan keberangkatan, hingga
                proses pendaftaran jamaah.
              </p>
            </div>

            {[
              {
                icon: Phone,
                label: "Telepon dan WhatsApp",
                value: "+62 822-2002-0063",
                href: "https://wa.me/6282220020063",
                external: true,
              },
              {
                icon: Mail,
                label: "Alamat Email",
                value: "info@mudahdanamanah.com",
                href: "mailto:info@mudahdanamanah.com",
                external: false,
              },
              {
                icon: MapPin,
                label: "Alamat Kantor",
                value: "WTC Matahari, Ruko Jl. Raya Serpong No. 906",
                href: "#contact",
                external: false,
              },
            ].map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  {...(contact.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-start gap-5"
                >
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-gradient-gold group-hover:shadow-gold">
                    <Icon className="h-6 w-6 text-primary transition-colors group-hover:text-foreground" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">
                      {contact.label}
                    </p>

                    <p className="mt-0.5 font-semibold text-foreground">
                      {contact.value}
                    </p>
                  </div>
                </a>
              );
            })}

            {/* Jam Operasional */}
            <div className="mt-4 rounded-2xl bg-gradient-green p-8 text-primary-foreground">
              <h3 className="mb-3 font-display text-2xl font-bold">
                Jam Layanan
              </h3>

              <div className="space-y-2 text-sm text-primary-foreground/80">
                <div className="flex items-center justify-between gap-4">
                  <span>Senin - Jumat</span>
                  <span className="font-medium">09.00 - 17.00 WIB</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span>Sabtu</span>
                  <span className="font-medium">Tutup</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span>Minggu dan Tanggal Merah</span>
                  <span className="font-medium">Tutup</span>
                </div>
              </div>

              <p className="mt-5 border-t border-primary-foreground/15 pt-4 text-sm leading-relaxed text-primary-foreground/80">
                Punya pertanyaan tentang perjalanan umrah Anda? Hubungi kami
                selama jam layanan untuk mendapatkan informasi lebih lanjut.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;