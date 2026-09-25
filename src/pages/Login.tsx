import heroImage from "@/assets/hero-mecca.jpg";
import logo from "@/assets/logo.png";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Selamat datang kembali!",
      description:
        "Fitur login akan segera aktif. Tampilan ini masih demo frontend.",
    });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left visual panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden">
        <img
          src={heroImage}
          alt="Masjid al-Haram, Mecca"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/85" />
        <Link to="/" className="relative z-10 flex items-center gap-3">
          <img src={logo} alt="logo" className="h-11 w-11 object-contain" />
          <span className="text-xl font-display font-bold text-primary-foreground">
            Mudah &amp; Amanah
          </span>
        </Link>
        <div className="relative z-10">
          <p className="text-gold font-display text-lg mb-3">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <h2 className="text-4xl font-display font-bold text-primary-foreground leading-tight mb-4">
            Selamat Datang
            <span className="block text-gradient-gold">Jamaah Terhormat</span>
          </h2>
          <p className="text-primary-foreground/80 max-w-md">
            Masuk ke akun Anda untuk mengelola pendaftaran, memantau jadwal
            keberangkatan, dan konsultasi perjalanan Umrah Anda.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 md:p-12 bg-cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>

          <div className="lg:hidden flex items-center gap-3 mb-6">
            <img src={logo} alt="logo" className="h-10 w-10 object-contain" />
            <span className="text-lg font-display font-bold text-primary">
              Mudah &amp; Amanah
            </span>
          </div>

          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Masuk Akun
          </h1>
          <p className="text-muted-foreground mb-8">
            Silakan masuk untuk melanjutkan perjalanan ibadah Anda.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="email@contoh.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full pl-11 pr-11 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="Masukkan kata sandi"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.remember}
                  onChange={(e) =>
                    setFormData({ ...formData, remember: e.target.checked })
                  }
                  className="rounded border-input accent-primary"
                />
                Ingat saya
              </label>
              <a href="#" className="text-primary font-medium hover:underline">
                Lupa kata sandi?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-gold text-foreground font-bold py-3.5 rounded-lg shadow-gold hover:shadow-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 text-lg"
            >
              <LogIn size={18} />
              Masuk
            </button>
          </form>

          <p className="text-center text-muted-foreground mt-8">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-primary font-semibold hover:underline"
            >
              Daftar Sekarang
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
