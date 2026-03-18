const Footer = () => {
  return (
    <footer className="bg-green-dark text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-2xl font-bold mb-3">Mudah & Amanah Travel</h3>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Biro perjalanan Umrah terpercaya dengan izin resmi Kementerian Agama RI. Melayani dengan sepenuh hati sejak 2014.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold mb-3">Menu</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              {["Beranda", "Paket Umrah", "Layanan", "Testimoni", "Tentang Kami", "Hubungi Kami"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold mb-3">Legalitas</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>SK Kemenag: No. 123/2014</li>
              <li>PPIU Resmi Terdaftar</li>
              <li>Anggota AMPHURI</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center text-sm text-primary-foreground/40">
          © {new Date().getFullYear()} Mudah dan Amanah Travel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
