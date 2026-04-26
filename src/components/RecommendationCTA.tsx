import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const RecommendationCTA = () => (
  <section className="py-16 bg-gradient-green text-primary-foreground">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-gradient-gold text-foreground px-4 py-1.5 rounded-full text-xs font-bold mb-4">
          <Sparkles size={14} /> FITUR BARU
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
          Bingung Pilih Paket Umrah?
        </h2>
        <p className="text-primary-foreground/90 max-w-xl mx-auto mb-6">
          Gunakan sistem rekomendasi cerdas kami berbasis decision tree. Pilih kriteria budget, hotel, penerbangan, dan lainnya — kami carikan paket terbaik untuk Anda.
        </p>
        <Link
          to="/rekomendasi"
          className="inline-flex items-center gap-2 bg-gradient-gold text-foreground font-semibold px-6 py-3 rounded-lg shadow-gold hover:scale-105 transition-transform"
        >
          Coba Rekomendasi Paket <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  </section>
);

export default RecommendationCTA;
