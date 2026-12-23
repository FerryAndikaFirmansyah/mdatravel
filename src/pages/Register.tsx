
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ArrowLeft,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { registerUser } from "@/lib/api";
import logo from "@/assets/logo.png";
import medinaImage from "@/assets/medina-mosque.jpg";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    // Validasi konfirmasi password
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Kata sandi tidak cocok",
        description:
          "Pastikan konfirmasi kata sandi sama dengan kata sandi Anda.",
        variant: "destructive",
      });
      return;
    }

    // Validasi minimal password
    if (formData.password.length < 8) {
      toast({
        title: "Kata sandi terlalu pendek",
        description: "Kata sandi harus memiliki minimal 8 karakter.",
        variant: "destructive",
      });
      return;
    }

    // Validasi persetujuan
    if (!formData.agree) {
      toast({
        title: "Persetujuan diperlukan",
        description:
          "Silakan setujui syarat & ketentuan terlebih dahulu.",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);

      // Kirim data registrasi ke backend
      const response = await registerUser({
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      });

      toast({
        title: "Registrasi Berhasil!",
        description:
          response.message ||
          "Akun Anda berhasil dibuat. Silakan masuk.",
      });

      // Arahkan ke halaman login
      navigate("/login", { replace: true });

    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message ||
          "Terjadi kesalahan saat melakukan registrasi.";

      toast({
        title: "Registrasi Gagal!",
        description: message,
        variant: "destructive",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left form panel */}
      <div className="flex items-center justify-center p-6 md:p-12 bg-cream order-2 lg:order-1">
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
            Buat Akun
          </h1>

          <p className="text-muted-foreground mb-8">
            Daftar untuk mulai merencanakan perjalanan Umrah Anda.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nama Lengkap */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Nama Lengkap
              </label>

              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="Masukkan nama lengkap"
                />
              </div>
            </div>

            {/* Email dan WhatsApp */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Email
                </label>

                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    className="w-full pl-11 pr-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                    placeholder="email@contoh.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  No. WhatsApp
                </label>

                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                    className="w-full pl-11 pr-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                    placeholder="08xxxxxxxxxx"
                  />
                </div>
              </div>
            </div>

            {/* Kata Sandi */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Kata Sandi
              </label>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className="w-full pl-11 pr-11 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="Minimal 8 karakter"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Konfirmasi Kata Sandi */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Konfirmasi Kata Sandi
              </label>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type={showConfirm ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full pl-11 pr-11 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  placeholder="Ulangi kata sandi"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Persetujuan */}
            <label className="flex items-start gap-2 text-sm text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agree}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    agree: e.target.checked,
                  })
                }
                className="mt-1 rounded border-input accent-primary"
              />

              <span>
                Saya menyetujui{" "}
                <a
                  href="#"
                  className="text-primary font-medium hover:underline"
                >
                  Syarat &amp; Ketentuan
                </a>{" "}
                dan{" "}
                <a
                  href="#"
                  className="text-primary font-medium hover:underline"
                >
                  Kebijakan Privasi
                </a>
                .
              </span>
            </label>

            {/* Tombol Daftar */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-gold text-foreground font-bold py-3.5 rounded-lg shadow-gold hover:shadow-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 text-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Memproses...
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  Daftar
                </>
              )}
            </button>
          </form>

          <p className="text-center text-muted-foreground mt-8">
            Sudah punya akun?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right visual panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden order-1 lg:order-2">
        <img
          src={medinaImage}
          alt="Masjid Nabawi, Medina"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/85" />

        <Link
          to="/"
          className="relative z-10 flex items-center gap-3 justify-end"
        >
          <span className="text-xl font-display font-bold text-primary-foreground">
            Mudah &amp; Amanah
          </span>
          <img src={logo} alt="logo" className="h-11 w-11 object-contain" />
        </Link>

        <div className="relative z-10 text-right">
          <p className="text-gold font-display text-lg mb-3">
            لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
          </p>

          <h2 className="text-4xl font-display font-bold text-primary-foreground leading-tight mb-4">
            Mulai Perjalanan
            <span className="block text-gradient-gold">
              Ibadah Anda
            </span>
          </h2>

          <p className="text-primary-foreground/80 max-w-md ml-auto">
            Bergabunglah bersama ribuan jamaah yang telah mempercayakan
            perjalanan Umrah mereka kepada kami — mudah, aman, dan penuh berkah.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
