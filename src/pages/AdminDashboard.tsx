import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  Edit3,
  Eye,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import logo from "@/assets/logomda.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import {
  createAdminPackage,
  deleteAdminPackage,
  fetchAdminActivities,
  fetchAdminCustomerDetail,
  fetchAdminCustomers,
  fetchAdminOverview,
  fetchAdminPackages,
  fetchAdminRegistrations,
  updateAdminPackage,
  updateAdminRegistrationStatus,
  type ActivityLogItem,
  type AdminCustomerDetail,
  type AdminCustomerSummary,
  type AdminOverviewData,
  type PackageItem,
  type RecommendationHistoryItem,
  type RegistrationItem,
  type RegistrationStatus,
} from "@/lib/api";
import { useAuthSession } from "@/lib/auth";

type AdminTab =
  | "overview"
  | "aktivitas"
  | "pendaftaran"
  | "pelanggan"
  | "paket";

const STATUS_OPTIONS: RegistrationStatus[] = [
  "Menunggu",
  "Diproses",
  "Diterima",
  "Ditolak",
  "Selesai",
];

const PIE_COLORS: Record<string, string> = {
  Menunggu: "#B4935A",
  Diproses: "#A3AD98",
  Diterima: "#294236",
  Selesai: "#1e5638",
  Ditolak: "#b91c1c",
};

function StatusBadge({ status }: { status: RegistrationStatus | null }) {
  if (!status) {
    return (
      <span className="inline-flex rounded-full border border-[#A3AD98]/50 bg-[#F2EFEA] px-2.5 py-0.5 text-[11px] font-medium text-[#294236]/70">
        Belum Mendaftar
      </span>
    );
  }
  const map: Record<RegistrationStatus, string> = {
    Menunggu: "bg-[#B4935A]/20 text-[#7a5d2c] border-[#B4935A]/50",
    Diproses: "bg-[#A3AD98]/35 text-[#294236] border-[#A3AD98]",
    Diterima: "bg-[#294236] text-[#F2EFEA] border-[#294236]",
    Selesai: "bg-emerald-800 text-white border-emerald-900",
    Ditolak: "bg-red-100 text-red-800 border-red-300",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${map[status]}`}
    >
      {status}
    </span>
  );
}

function CategoryBadge({ kategori }: { kategori: ActivityLogItem["kategori"] }) {
  const styles: Record<ActivityLogItem["kategori"], string> = {
    auth: "bg-[#A3AD98]/30 text-[#294236]",
    pendaftaran: "bg-[#294236] text-[#F2EFEA]",
    rekomendasi: "bg-[#B4935A]/25 text-[#6e5224]",
    paket: "bg-emerald-900/15 text-[#294236]",
    admin: "bg-[#B4935A] text-[#294236]",
    umum: "bg-[#E8E3DB] text-[#294236]/80",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${styles[kategori]}`}
    >
      {kategori}
    </span>
  );
}

const emptyPackageForm: Partial<PackageItem> = {
  namaPaket: "",
  kategori: "reguler",
  tujuan: "Makkah & Madinah",
  durasi: "9 Hari",
  harga: 32000000,
  fasilitas: "",
  kuota: 40,
  tanggalKeberangkatan: "",
  deskripsi: "",
  gambar: "/images/detail_paket/umrah-reguler.png",
  status: "Aktif",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuthSession();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Data states
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [customers, setCustomers] = useState<AdminCustomerSummary[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [activities, setActivities] = useState<ActivityLogItem[]>([]);
  const [recommendations, setRecommendations] = useState<RecommendationHistoryItem[]>([]);

  // Filters
  const [regStatusFilter, setRegStatusFilter] = useState<string>("Semua");
  const [regSearch, setRegSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [activityCategory, setActivityCategory] = useState("semua");
  const [activitySearch, setActivitySearch] = useState("");
  const [activitySubTab, setActivitySubTab] = useState<"log" | "rekomendasi">("log");

  // Modals
  const [selectedReg, setSelectedReg] = useState<RegistrationItem | null>(null);
  const [statusInput, setStatusInput] = useState<RegistrationStatus>("Menunggu");
  const [adminNoteInput, setAdminNoteInput] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [customerDetail, setCustomerDetail] = useState<AdminCustomerDetail | null>(null);
  const [customerModalOpen, setCustomerModalOpen] = useState(false);

  const [pkgModalOpen, setPkgModalOpen] = useState(false);
  const [editingPkgId, setEditingPkgId] = useState<number | null>(null);
  const [pkgForm, setPkgForm] = useState<Partial<PackageItem>>(emptyPackageForm);
  const [savingPkg, setSavingPkg] = useState(false);

  // Guard: redirect if not Admin
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    } else if (!isAdmin) {
      toast({
        title: "Akses Ditolak",
        description: "Halaman ini khusus untuk Administrator dan Customer Service.",
        variant: "destructive",
      });
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const loadAllData = useCallback(async () => {
    if (!isAdmin) return;
    try {
      setLoading(true);
      const [ov, cust, regs, pkgs, act] = await Promise.all([
        fetchAdminOverview(),
        fetchAdminCustomers(customerSearch),
        fetchAdminRegistrations({ status: regStatusFilter, search: regSearch }),
        fetchAdminPackages(),
        fetchAdminActivities({
          kategori: activityCategory,
          search: activitySearch,
          limit: 120,
        }),
      ]);
      setOverview(ov);
      setCustomers(cust);
      setRegistrations(regs);
      setPackages(pkgs);
      setActivities(act.activities);
      setRecommendations(act.recommendations);
    } catch (error) {
      toast({
        title: "Gagal Memuat Data Dashboard",
        description:
          (error as { message?: string })?.message ||
          "Pastikan server backend berjalan.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [isAdmin, customerSearch, regStatusFilter, regSearch, activityCategory, activitySearch]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  if (!isAuthenticated || !isAdmin || !user) {
    return null;
  }

  const openRegistrationModal = (reg: RegistrationItem) => {
    setSelectedReg(reg);
    setStatusInput(reg.status);
    setAdminNoteInput(reg.adminNote || "");
  };

  const handleSaveStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReg) return;
    try {
      setUpdatingStatus(true);
      await updateAdminRegistrationStatus(selectedReg.id, {
        status: statusInput,
        adminNote: adminNoteInput,
      });
      toast({
        title: "Status Pendaftaran Diperbarui",
        description: `Pendaftaran #REG-${String(selectedReg.id).padStart(4, "0")} kini berstatus "${statusInput}".`,
      });
      setSelectedReg(null);
      loadAllData();
    } catch (error) {
      toast({
        title: "Gagal Memperbarui Status",
        description:
          (error as { message?: string })?.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleOpenCustomerDetail = async (id: number) => {
    try {
      const detail = await fetchAdminCustomerDetail(id);
      setCustomerDetail(detail);
      setCustomerModalOpen(true);
    } catch {
      toast({
        title: "Gagal Memuat Detail Pelanggan",
        variant: "destructive",
      });
    }
  };

  const openCreatePackage = () => {
    setEditingPkgId(null);
    setPkgForm(emptyPackageForm);
    setPkgModalOpen(true);
  };

  const openEditPackage = (pkg: PackageItem) => {
    setEditingPkgId(pkg.id);
    setPkgForm({
      ...pkg,
      tanggalKeberangkatan: pkg.tanggalKeberangkatan
        ? String(pkg.tanggalKeberangkatan).slice(0, 10)
        : "",
    });
    setPkgModalOpen(true);
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingPkg(true);
      if (editingPkgId) {
        await updateAdminPackage(editingPkgId, pkgForm);
        toast({ title: "Paket Umrah Diperbarui" });
      } else {
        await createAdminPackage(pkgForm);
        toast({ title: "Paket Umrah Baru Ditambahkan" });
      }
      setPkgModalOpen(false);
      loadAllData();
    } catch (error) {
      toast({
        title: "Gagal Menyimpan Paket",
        description:
          (error as { message?: string })?.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    } finally {
      setSavingPkg(false);
    }
  };

  const handleDeletePackage = async (pkg: PackageItem) => {
    if (!window.confirm(`Hapus atau nonaktifkan paket "${pkg.namaPaket}"?`)) {
      return;
    }
    try {
      const res = await deleteAdminPackage(pkg.id);
      toast({ title: "Berhasil", description: res.message });
      loadAllData();
    } catch (error) {
      toast({
        title: "Gagal Menghapus Paket",
        description:
          (error as { message?: string })?.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    }
  };

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", label: "Ringkasan & Statistik", icon: LayoutDashboard },
    { id: "aktivitas", label: "Aktivitas Website", icon: Activity, badge: overview?.counts.totalActivities },
    {
      id: "pendaftaran",
      label: "Data Pendaftaran",
      icon: ClipboardList,
      badge: overview?.counts.pendingRegistrations,
    },
    { id: "pelanggan", label: "Data Pelanggan", icon: Users, badge: overview?.counts.totalCustomers },
    { id: "paket", label: "Kelola Paket Umrah", icon: Package },
  ];

  return (
    <div className="flex min-h-screen bg-[#F2EFEA] text-[#294236]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR - JEWEL GREEN */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#294236] text-[#F2EFEA] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="MDA Travel" className="h-10 w-10 object-contain" />
            <div>
              <p className="font-display text-base font-bold text-white leading-tight">
                MDA Travelindo
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B4935A]">
                Admin Portal
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#E8E3DB] hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Admin Identity */}
        <div className="mx-4 mt-5 rounded-2xl border border-[#B4935A]/30 bg-[#1E3128] p-4">
          <p className="text-[11px] font-medium text-[#B4935A]">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <p className="mt-1 truncate font-semibold text-white">{user.fullName}</p>
          <span className="mt-1 inline-block rounded-full bg-[#B4935A]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B4935A]">
            {user.role}
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-6 flex-1 space-y-1.5 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#B4935A] text-[#294236] shadow-md"
                    : "text-[#E8E3DB]/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-[#294236] text-[#F2EFEA]"
                        : "bg-white/15 text-[#E8E3DB]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="space-y-2 border-t border-white/10 p-4">
          <Link
            to="/"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-[#E8E3DB]/85 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#B4935A]" />
            Lihat Website Utama
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-red-200 transition hover:bg-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            Keluar Akun
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#A3AD98]/35 bg-[#F2EFEA]/95 px-4 py-4 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#A3AD98]/50 bg-[#E8E3DB] p-2 text-[#294236] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl font-bold text-[#294236] md:text-2xl">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-[#294236]/65">
                Sistem Monitoring &amp; Manajemen Perjalanan Umrah MDA Wisata Travelindo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-[#294236]/70 sm:inline">
              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <button
              type="button"
              onClick={loadAllData}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#294236] px-4 py-2 text-xs font-bold text-[#F2EFEA] shadow-sm transition hover:bg-[#1e3128]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#B4935A] ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 space-y-8">
          {/* =========================================
              TAB 1: OVERVIEW & STATISTICS
          ========================================= */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* KPI Grid */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#294236]/70">
                      Pelanggan Terdaftar
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#294236] text-[#B4935A]">
                      <Users className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-[#294236]">
                    {overview?.counts.totalCustomers ?? 0}
                  </p>
                  <p className="mt-1 text-xs text-[#294236]/70">
                    Total akun jamaah aktif di website
                  </p>
                </div>

                <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#294236]/70">
                      Pendaftaran Umrah
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#294236] text-[#B4935A]">
                      <ClipboardList className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-[#294236]">
                    {overview?.counts.totalRegistrations ?? 0}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#8c6930]">
                    {overview?.counts.pendingRegistrations ?? 0} menunggu verifikasi
                  </p>
                </div>

                <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#294236]/70">
                      Total Jamaah
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#294236] text-[#B4935A]">
                      <UserCheck className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-[#294236]">
                    {overview?.counts.totalJamaah ?? 0}
                  </p>
                  <p className="mt-1 text-xs text-[#294236]/70">
                    {overview?.counts.approvedRegistrations ?? 0} pendaftaran diterima/selesai
                  </p>
                </div>

                <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#294236] p-5 text-[#F2EFEA] shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#A3AD98]">
                      Aktivitas &amp; Rekomendasi
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B4935A] text-[#294236]">
                      <Activity className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-white">
                    {overview?.counts.totalActivities ?? 0}
                  </p>
                  <p className="mt-1 text-xs text-[#E8E3DB]/80">
                    {overview?.counts.totalRecommendations ?? 0} riwayat rekomendasi tersimpan
                  </p>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid gap-6 lg:grid-cols-3">
                {/* Daily Activity Trend */}
                <div className="rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-6 lg:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#294236]">
                        Tren Aktivitas Website (14 Hari Terakhir)
                      </h3>
                      <p className="text-xs text-[#294236]/70">
                        Total aktivitas pengguna, pencarian rekomendasi, dan pendaftaran baru
                      </p>
                    </div>
                    <TrendingUp className="h-5 w-5 text-[#B4935A]" />
                  </div>

                  <div className="h-64 w-full">
                    {overview?.dailyTrend && overview.dailyTrend.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={overview.dailyTrend}>
                          <defs>
                            <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#294236" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#294236" stopOpacity={0.05} />
                            </linearGradient>
                            <linearGradient id="brassGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#B4935A" stopOpacity={0.5} />
                              <stop offset="95%" stopColor="#B4935A" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#A3AD98" opacity={0.35} />
                          <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: "#294236" }}
                            tickFormatter={(v) => String(v).slice(5)}
                          />
                          <YAxis tick={{ fontSize: 11, fill: "#294236" }} allowDecimals={false} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#F2EFEA",
                              borderColor: "#A3AD98",
                              borderRadius: "12px",
                              color: "#294236",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="totalAktivitas"
                            name="Total Aktivitas"
                            stroke="#294236"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#greenGrad)"
                          />
                          <Area
                            type="monotone"
                            dataKey="rekomendasi"
                            name="Rekomendasi"
                            stroke="#B4935A"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#brassGrad)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#294236]/60">
                        Belum ada data tren aktivitas tercatat.
                      </div>
                    )}
                  </div>
                </div>

                {/* Registration Status Pie */}
                <div className="rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-6">
                  <h3 className="font-display text-lg font-bold text-[#294236]">
                    Status Pendaftaran
                  </h3>
                  <p className="mb-4 text-xs text-[#294236]/70">
                    Distribusi tahap verifikasi jamaah
                  </p>

                  <div className="h-52 w-full">
                    {overview?.statusDistribution && overview.statusDistribution.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={overview.statusDistribution}
                            dataKey="total"
                            nameKey="status"
                            innerRadius={45}
                            outerRadius={75}
                            paddingAngle={3}
                          >
                            {overview.statusDistribution.map((entry) => (
                              <Cell
                                key={entry.status}
                                fill={PIE_COLORS[entry.status] || "#294236"}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#294236]/60">
                        Belum ada pendaftaran masuk.
                      </div>
                    )}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {(overview?.statusDistribution || []).map((s) => (
                      <span
                        key={s.status}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFEA] px-2.5 py-1 text-xs font-semibold text-[#294236]"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: PIE_COLORS[s.status] || "#294236" }}
                        />
                        {s.status}: {s.total}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Grid: Recent Registrations + Recent Activities */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Recent Registrations */}
                <div className="rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#294236]">
                      Pendaftaran Terbaru
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab("pendaftaran")}
                      className="text-xs font-bold text-[#294236] underline decoration-[#B4935A]"
                    >
                      Kelola Semua
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(overview?.recentRegistrations || []).length === 0 ? (
                      <p className="py-6 text-center text-sm text-[#294236]/60">
                        Belum ada pendaftaran masuk.
                      </p>
                    ) : (
                      overview?.recentRegistrations.map((reg) => (
                        <div
                          key={reg.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-[#A3AD98]/35 bg-[#F2EFEA] p-4"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-bold text-sm text-[#294236]">
                              {reg.customerName}
                            </p>
                            <p className="truncate text-xs text-[#294236]/70">
                              {reg.packageName} • {reg.jamaahCount} Jamaah
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <StatusBadge status={reg.status} />
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Live Website Activities */}
                <div className="rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#294236]">
                      Aktivitas Website Terkini
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab("aktivitas")}
                      className="text-xs font-bold text-[#294236] underline decoration-[#B4935A]"
                    >
                      Lihat Log Lengkap
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(overview?.recentActivities || []).length === 0 ? (
                      <p className="py-6 text-center text-sm text-[#294236]/60">
                        Belum ada log aktivitas website.
                      </p>
                    ) : (
                      overview?.recentActivities.slice(0, 6).map((act) => (
                        <div
                          key={act.id}
                          className="rounded-2xl border border-[#A3AD98]/35 bg-[#F2EFEA] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <CategoryBadge kategori={act.kategori} />
                            <span className="text-[11px] text-[#294236]/60">
                              {new Date(act.createdAt).toLocaleString("id-ID", {
                                day: "2-digit",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-bold text-[#294236]">
                            {act.aksi}
                          </p>
                          <p className="text-xs text-[#294236]/70">
                            {act.userName} ({act.userRole}) — {act.deskripsi || "-"}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================
              TAB 2: WEBSITE ACTIVITY & RECOMMENDATIONS
          ========================================= */}
          {activeTab === "aktivitas" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActivitySubTab("log")}
                    className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                      activitySubTab === "log"
                        ? "bg-[#294236] text-[#F2EFEA]"
                        : "border border-[#A3AD98]/50 bg-[#E8E3DB] text-[#294236]"
                    }`}
                  >
                    Log Aktivitas Website ({activities.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivitySubTab("rekomendasi")}
                    className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                      activitySubTab === "rekomendasi"
                        ? "bg-[#294236] text-[#F2EFEA]"
                        : "border border-[#A3AD98]/50 bg-[#E8E3DB] text-[#294236]"
                    }`}
                  >
                    Riwayat Rekomendasi Pelanggan ({recommendations.length})
                  </button>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#294236]/50" />
                  <input
                    type="text"
                    value={activitySearch}
                    onChange={(e) => setActivitySearch(e.target.value)}
                    placeholder="Cari nama, aksi, atau paket..."
                    className="w-full rounded-xl border border-[#A3AD98]/50 bg-[#E8E3DB] py-2 pl-9 pr-3 text-sm text-[#294236] outline-none focus:border-[#294236]"
                  />
                </div>
              </div>

              {activitySubTab === "log" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {["semua", "auth", "pendaftaran", "rekomendasi", "paket", "admin", "umum"].map(
                      (kat) => (
                        <button
                          key={kat}
                          type="button"
                          onClick={() => setActivityCategory(kat)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                            activityCategory === kat
                              ? "bg-[#B4935A] text-[#294236]"
                              : "bg-[#E8E3DB] text-[#294236]/75 hover:bg-[#A3AD98]/35"
                          }`}
                        >
                          {kat}
                        </button>
                      )
                    )}
                  </div>

                  <div className="overflow-hidden rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB]">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-[#A3AD98]/40 bg-[#294236] text-xs uppercase text-[#F2EFEA]">
                          <tr>
                            <th className="px-5 py-3.5">Waktu</th>
                            <th className="px-5 py-3.5">Kategori</th>
                            <th className="px-5 py-3.5">Aktor / Pengguna</th>
                            <th className="px-5 py-3.5">Aktivitas</th>
                            <th className="px-5 py-3.5">Detail</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#A3AD98]/30 bg-[#F2EFEA]/70">
                          {activities.length === 0 ? (
                            <tr>
                              <td
                                colSpan={5}
                                className="px-5 py-10 text-center text-[#294236]/60"
                              >
                                Tidak ada aktivitas ditemukan.
                              </td>
                            </tr>
                          ) : (
                            activities.map((act) => (
                              <tr key={act.id} className="hover:bg-white/60">
                                <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#294236]/75">
                                  {new Date(act.createdAt).toLocaleString("id-ID")}
                                </td>
                                <td className="px-5 py-3.5">
                                  <CategoryBadge kategori={act.kategori} />
                                </td>
                                <td className="px-5 py-3.5">
                                  <p className="font-semibold text-[#294236]">
                                    {act.userName || "Pengunjung"}
                                  </p>
                                  <p className="text-[11px] text-[#294236]/60">
                                    {act.userRole}
                                  </p>
                                </td>
                                <td className="px-5 py-3.5 font-semibold text-[#294236]">
                                  {act.aksi}
                                </td>
                                <td className="max-w-md px-5 py-3.5 text-xs text-[#294236]/80">
                                  {act.deskripsi || "-"}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#A3AD98]/40 bg-[#294236] text-xs uppercase text-[#F2EFEA]">
                        <tr>
                          <th className="px-5 py-3.5">Tanggal</th>
                          <th className="px-5 py-3.5">Pelanggan</th>
                          <th className="px-5 py-3.5">Anggaran &amp; Durasi</th>
                          <th className="px-5 py-3.5">Hasil Rekomendasi</th>
                          <th className="px-5 py-3.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#A3AD98]/30 bg-[#F2EFEA]/70">
                        {recommendations.length === 0 ? (
                          <tr>
                            <td
                              colSpan={5}
                              className="px-5 py-10 text-center text-[#294236]/60"
                            >
                              Belum ada riwayat rekomendasi tersimpan.
                            </td>
                          </tr>
                        ) : (
                          recommendations.map((rec) => (
                            <tr key={rec.id} className="hover:bg-white/60">
                              <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#294236]/75">
                                {new Date(rec.createdAt).toLocaleDateString("id-ID")}
                              </td>
                              <td className="px-5 py-3.5">
                                <p className="font-semibold text-[#294236]">
                                  {rec.customerName}
                                </p>
                                <p className="text-xs text-[#294236]/60">
                                  {rec.customerEmail}
                                </p>
                              </td>
                              <td className="px-5 py-3.5 text-xs text-[#294236]/80">
                                {rec.budget || "-"} • {rec.duration || "-"}
                              </td>
                              <td className="px-5 py-3.5 font-bold text-[#294236]">
                                {rec.packageName || rec.resultName}
                              </td>
                              <td className="px-5 py-3.5">
                                <span className="rounded-full bg-[#B4935A]/20 px-2.5 py-1 text-xs font-bold text-[#294236]">
                                  {rec.status}
                                </span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================
              TAB 3: REGISTRATION MANAGEMENT
          ========================================= */}
          {activeTab === "pendaftaran" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2">
                  {["Semua", ...STATUS_OPTIONS].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setRegStatusFilter(st)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                        regStatusFilter === st
                          ? "bg-[#294236] text-[#F2EFEA]"
                          : "bg-[#E8E3DB] text-[#294236]/80 hover:bg-[#A3AD98]/35"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#294236]/50" />
                  <input
                    type="text"
                    value={regSearch}
                    onChange={(e) => setRegSearch(e.target.value)}
                    placeholder="Cari nama pelanggan / paket..."
                    className="w-full rounded-xl border border-[#A3AD98]/50 bg-[#E8E3DB] py-2 pl-9 pr-3 text-sm text-[#294236] outline-none focus:border-[#294236]"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#A3AD98]/40 bg-[#294236] text-xs uppercase text-[#F2EFEA]">
                      <tr>
                        <th className="px-5 py-3.5">ID</th>
                        <th className="px-5 py-3.5">Pelanggan</th>
                        <th className="px-5 py-3.5">Paket Umrah</th>
                        <th className="px-5 py-3.5">Jamaah</th>
                        <th className="px-5 py-3.5">Tanggal Daftar</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#A3AD98]/30 bg-[#F2EFEA]/70">
                      {registrations.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-5 py-10 text-center text-[#294236]/60"
                          >
                            Tidak ada data pendaftaran sesuai filter.
                          </td>
                        </tr>
                      ) : (
                        registrations.map((reg) => (
                          <tr key={reg.id} className="hover:bg-white/60">
                            <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#294236]">
                              #REG-{String(reg.id).padStart(4, "0")}
                            </td>
                            <td className="px-5 py-3.5">
                              <p className="font-bold text-[#294236]">
                                {reg.customerName}
                              </p>
                              <p className="text-xs text-[#294236]/65">
                                {reg.customerPhone || reg.customerEmail}
                              </p>
                            </td>
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-[#294236]">
                                {reg.packageName}
                              </p>
                              <p className="text-xs text-[#294236]/65">
                                Rp{Number(reg.price).toLocaleString("id-ID")}
                              </p>
                            </td>
                            <td className="px-5 py-3.5 text-xs font-semibold text-[#294236]">
                              {reg.jamaah.length} Orang
                            </td>
                            <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#294236]/75">
                              {new Date(reg.registeredAt).toLocaleDateString("id-ID")}
                            </td>
                            <td className="px-5 py-3.5">
                              <StatusBadge status={reg.status} />
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <div className="inline-flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => openRegistrationModal(reg)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#294236] px-3 py-1.5 text-xs font-bold text-[#F2EFEA] transition hover:bg-[#1e3128]"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[#B4935A]" />
                                  Verifikasi
                                </button>
                                {reg.customerPhone && (
                                  <a
                                    href={`https://wa.me/${reg.customerPhone.replace(
                                      /^0/,
                                      "62"
                                    )}?text=${encodeURIComponent(
                                      `Assalamualaikum ${reg.customerName}, kami dari tim MDA Wisata Travelindo ingin menginformasikan status pendaftaran paket ${reg.packageName} (#REG-${String(
                                        reg.id
                                      ).padStart(4, "0")}) Anda: ${reg.status}.`
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-lg bg-[#B4935A] px-2.5 py-1.5 text-xs font-bold text-[#294236]"
                                    title="Hubungi via WhatsApp"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================
              TAB 4: CUSTOMER DIRECTORY
          ========================================= */}
          {activeTab === "pelanggan" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#294236]/75">
                  Menampilkan <strong>{customers.length}</strong> pelanggan terdaftar.
                </p>
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#294236]/50" />
                  <input
                    type="text"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    placeholder="Cari nama, email, atau nomor HP..."
                    className="w-full rounded-xl border border-[#A3AD98]/50 bg-[#E8E3DB] py-2 pl-9 pr-3 text-sm text-[#294236] outline-none focus:border-[#294236]"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#A3AD98]/40 bg-[#294236] text-xs uppercase text-[#F2EFEA]">
                      <tr>
                        <th className="px-5 py-3.5">Nama Pelanggan</th>
                        <th className="px-5 py-3.5">Kontak</th>
                        <th className="px-5 py-3.5">Pendaftaran</th>
                        <th className="px-5 py-3.5">Jamaah</th>
                        <th className="px-5 py-3.5">Status Terakhir</th>
                        <th className="px-5 py-3.5">Terdaftar Sejak</th>
                        <th className="px-5 py-3.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#A3AD98]/30 bg-[#F2EFEA]/70">
                      {customers.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-5 py-10 text-center text-[#294236]/60"
                          >
                            Tidak ada data pelanggan ditemukan.
                          </td>
                        </tr>
                      ) : (
                        customers.map((c) => (
                          <tr key={c.id} className="hover:bg-white/60">
                            <td className="px-5 py-3.5">
                              <p className="font-bold text-[#294236]">{c.fullName}</p>
                              <p className="text-xs text-[#294236]/60">
                                {c.gender === "L"
                                  ? "Laki-laki"
                                  : c.gender === "P"
                                  ? "Perempuan"
                                  : "Profil belum lengkap"}
                              </p>
                            </td>
                            <td className="px-5 py-3.5 text-xs">
                              <p className="font-medium text-[#294236]">{c.email}</p>
                              <p className="text-[#294236]/65">{c.phone || "-"}</p>
                            </td>
                            <td className="px-5 py-3.5 font-semibold text-[#294236]">
                              {c.totalRegistrations}x
                            </td>
                            <td className="px-5 py-3.5 font-semibold text-[#294236]">
                              {c.totalJamaah} Orang
                            </td>
                            <td className="px-5 py-3.5">
                              <StatusBadge status={c.latestStatus} />
                            </td>
                            <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#294236]/70">
                              {new Date(c.createdAt).toLocaleDateString("id-ID")}
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => handleOpenCustomerDetail(c.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#294236] px-3 py-1.5 text-xs font-bold text-[#F2EFEA] transition hover:bg-[#1e3128]"
                              >
                                <Eye className="h-3.5 w-3.5 text-[#B4935A]" />
                                Detail
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================
              TAB 5: PACKAGE MANAGEMENT
          ========================================= */}
          {activeTab === "paket" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#294236]/75">
                  Kelola katalog paket perjalanan Umrah yang tersimpan di database.
                </p>
                <button
                  type="button"
                  onClick={openCreatePackage}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#294236] px-5 py-2.5 text-sm font-bold text-[#F2EFEA] shadow-sm transition hover:bg-[#1e3128]"
                >
                  <Plus className="h-4 w-4 text-[#B4935A]" />
                  Tambah Paket Baru
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col justify-between rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-5 shadow-sm"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#294236] px-3 py-1 text-[11px] font-bold uppercase text-[#B4935A]">
                          {pkg.kategori || "reguler"}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            pkg.status === "Aktif"
                              ? "bg-emerald-800/15 text-emerald-900"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {pkg.status}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-bold text-[#294236]">
                        {pkg.namaPaket}
                      </h4>
                      <p className="mt-1 text-lg font-bold text-[#8c6930]">
                        Rp{Number(pkg.harga).toLocaleString("id-ID")}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#294236]/75">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#B4935A]" />
                          {pkg.durasi}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-[#B4935A]" />
                          Kuota: {pkg.kuota ?? 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#B4935A]" />
                          {pkg.tanggalKeberangkatan
                            ? new Date(pkg.tanggalKeberangkatan).toLocaleDateString("id-ID")
                            : "Fleksibel"}
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#294236]/75">
                        {pkg.deskripsi || pkg.fasilitas}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#A3AD98]/35 pt-4">
                      <span className="text-xs font-semibold text-[#294236]/70">
                        {pkg.totalPendaftaran ?? 0} Pendaftar
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditPackage(pkg)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#294236]/25 bg-[#F2EFEA] px-3 py-1.5 text-xs font-bold text-[#294236] hover:bg-[#A3AD98]/30"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePackage(pkg)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-xs font-bold text-red-800 hover:bg-red-200"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =========================================
          MODAL: VERIFY / UPDATE REGISTRATION STATUS
      ========================================= */}
      <Dialog
        open={Boolean(selectedReg)}
        onOpenChange={(open) => !open && setSelectedReg(null)}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-[#A3AD98]/50 bg-[#F2EFEA] text-[#294236]">
          {selectedReg && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl font-bold text-[#294236]">
                  Verifikasi Pendaftaran #REG-{String(selectedReg.id).padStart(4, "0")}
                </DialogTitle>
                <DialogDescription className="text-[#294236]/70">
                  Pelanggan: <strong>{selectedReg.customerName}</strong> ({selectedReg.customerEmail}) •
                  Paket: <strong>{selectedReg.packageName}</strong>
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 pt-2">
                {/* Jamaah List */}
                <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-4">
                  <h4 className="mb-3 font-display text-base font-bold text-[#294236]">
                    Data Jamaah Terdaftar ({selectedReg.jamaah.length} Orang)
                  </h4>
                  {selectedReg.jamaah.length === 0 ? (
                    <p className="text-xs text-[#294236]/65">Belum ada data jamaah.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {selectedReg.jamaah.map((j, idx) => (
                        <div
                          key={j.id || idx}
                          className="rounded-xl bg-[#F2EFEA] p-3 text-xs space-y-1"
                        >
                          <p className="font-bold text-sm text-[#294236]">
                            {idx + 1}. {j.fullName}
                          </p>
                          <p>
                            NIK: {j.nik || "-"} • JK: {j.gender || "-"} • TTL:{" "}
                            {j.birthPlace || "-"}{" "}
                            {j.birthDate ? String(j.birthDate).slice(0, 10) : ""}
                          </p>
                          <p>
                            Paspor: {j.passportNumber || "-"} • Exp:{" "}
                            {j.passportExpiry ? String(j.passportExpiry).slice(0, 10) : "-"} • Mahram:{" "}
                            {j.mahramName || "-"}
                          </p>
                          <p>Alamat: {j.address || "-"}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Update Status Form */}
                <form onSubmit={handleSaveStatus} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-[#294236]">
                      Perbarui Status Pendaftaran
                    </label>
                    <select
                      value={statusInput}
                      onChange={(e) =>
                        setStatusInput(e.target.value as RegistrationStatus)
                      }
                      className="w-full rounded-xl border border-[#A3AD98] bg-white px-4 py-2.5 text-sm font-semibold text-[#294236]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-[#294236]">
                      Catatan Admin / CS untuk Pelanggan
                    </label>
                    <textarea
                      rows={3}
                      value={adminNoteInput}
                      onChange={(e) => setAdminNoteInput(e.target.value)}
                      placeholder="Contoh: Berkas KTP & paspor sudah diterima, jadwal manasik pada tanggal..."
                      className="w-full rounded-xl border border-[#A3AD98] bg-white px-4 py-2.5 text-sm text-[#294236]"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedReg(null)}
                      className="rounded-xl border border-[#A3AD98] px-4 py-2.5 text-xs font-bold text-[#294236]"
                    >
                      Tutup
                    </button>
                    <button
                      type="submit"
                      disabled={updatingStatus}
                      className="rounded-xl bg-[#294236] px-6 py-2.5 text-xs font-bold text-[#F2EFEA] hover:bg-[#1e3128] disabled:opacity-60"
                    >
                      {updatingStatus ? "Menyimpan..." : "Simpan Status"}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* =========================================
          MODAL: CUSTOMER DETAIL
      ========================================= */}
      <Dialog open={customerModalOpen} onOpenChange={setCustomerModalOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-[#A3AD98]/50 bg-[#F2EFEA] text-[#294236]">
          {customerDetail && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl font-bold text-[#294236]">
                  Profil Pelanggan: {customerDetail.profile.fullName}
                </DialogTitle>
                <DialogDescription className="text-[#294236]/70">
                  {customerDetail.profile.email} • {customerDetail.profile.phone || "Tanpa No. HP"}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 pt-2 text-sm">
                <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-4 space-y-1 text-xs">
                  <p>
                    <strong>Jenis Kelamin:</strong>{" "}
                    {customerDetail.profile.gender === "L"
                      ? "Laki-laki"
                      : customerDetail.profile.gender === "P"
                      ? "Perempuan"
                      : "-"}
                  </p>
                  <p>
                    <strong>Tanggal Lahir:</strong>{" "}
                    {customerDetail.profile.birthDate
                      ? String(customerDetail.profile.birthDate).slice(0, 10)
                      : "-"}
                  </p>
                  <p>
                    <strong>Alamat:</strong> {customerDetail.profile.address || "-"}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-display text-base font-bold text-[#294236]">
                    Riwayat Pendaftaran ({customerDetail.registrations.length})
                  </h4>
                  {customerDetail.registrations.length === 0 ? (
                    <p className="text-xs text-[#294236]/65">Belum ada pendaftaran.</p>
                  ) : (
                    <div className="space-y-2">
                      {customerDetail.registrations.map((r) => (
                        <div
                          key={r.id}
                          className="flex items-center justify-between rounded-xl border border-[#A3AD98]/40 bg-white/80 p-3 text-xs"
                        >
                          <div>
                            <p className="font-bold text-[#294236]">
                              #REG-{String(r.id).padStart(4, "0")} — {r.packageName}
                            </p>
                            <p className="text-[#294236]/65">
                              {r.jamaah.length} jamaah •{" "}
                              {new Date(r.registeredAt).toLocaleDateString("id-ID")}
                            </p>
                          </div>
                          <StatusBadge status={r.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-1.5 font-display text-base font-bold text-[#294236]">
                    <Sparkles className="h-4 w-4 text-[#B4935A]" />
                    Riwayat Rekomendasi ({customerDetail.recommendations.length})
                  </h4>
                  {customerDetail.recommendations.length === 0 ? (
                    <p className="text-xs text-[#294236]/65">
                      Belum ada riwayat rekomendasi.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {customerDetail.recommendations.map((rec) => (
                        <div
                          key={rec.id}
                          className="rounded-xl border border-[#A3AD98]/40 bg-white/80 p-3 text-xs"
                        >
                          <p className="font-bold text-[#294236]">
                            {rec.packageName || rec.resultName} ({rec.status})
                          </p>
                          <p className="text-[#294236]/65">
                            Anggaran: {rec.budget} • Durasi: {rec.duration}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* =========================================
          MODAL: CREATE / EDIT PACKAGE
      ========================================= */}
      <Dialog open={pkgModalOpen} onOpenChange={setPkgModalOpen}>
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto border-[#A3AD98]/50 bg-[#F2EFEA] text-[#294236]">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold text-[#294236]">
              {editingPkgId ? "Edit Paket Umrah" : "Tambah Paket Umrah Baru"}
            </DialogTitle>
            <DialogDescription className="text-[#294236]/70">
              Data paket akan tersimpan langsung ke tabel paket_travel.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSavePackage} className="space-y-4 pt-2 text-sm">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#294236]">
                Nama Paket *
              </label>
              <input
                type="text"
                required
                value={pkgForm.namaPaket || ""}
                onChange={(e) => setPkgForm({ ...pkgForm, namaPaket: e.target.value })}
                className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#294236]">
                  Kategori
                </label>
                <select
                  value={pkgForm.kategori || "reguler"}
                  onChange={(e) => setPkgForm({ ...pkgForm, kategori: e.target.value })}
                  className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
                >
                  <option value="reguler">Reguler</option>
                  <option value="premium">Premium</option>
                  <option value="vip">VIP</option>
                  <option value="ramadhan">Ramadhan</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#294236]">
                  Durasi
                </label>
                <input
                  type="text"
                  value={pkgForm.durasi || ""}
                  onChange={(e) => setPkgForm({ ...pkgForm, durasi: e.target.value })}
                  placeholder="9 Hari"
                  className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#294236]">
                  Harga (IDR) *
                </label>
                <input
                  type="number"
                  required
                  value={pkgForm.harga || 0}
                  onChange={(e) =>
                    setPkgForm({ ...pkgForm, harga: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#294236]">
                  Kuota Jamaah
                </label>
                <input
                  type="number"
                  value={pkgForm.kuota || 0}
                  onChange={(e) =>
                    setPkgForm({ ...pkgForm, kuota: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#294236]">
                  Tanggal Keberangkatan
                </label>
                <input
                  type="date"
                  value={pkgForm.tanggalKeberangkatan || ""}
                  onChange={(e) =>
                    setPkgForm({ ...pkgForm, tanggalKeberangkatan: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#294236]">
                  Status
                </label>
                <select
                  value={pkgForm.status || "Aktif"}
                  onChange={(e) =>
                    setPkgForm({
                      ...pkgForm,
                      status: e.target.value as "Aktif" | "Tidak Aktif",
                    })
                  }
                  className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Tidak Aktif">Tidak Aktif</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#294236]">
                Fasilitas
              </label>
              <input
                type="text"
                value={pkgForm.fasilitas || ""}
                onChange={(e) => setPkgForm({ ...pkgForm, fasilitas: e.target.value })}
                placeholder="Hotel bintang 5, Direct flight, Makan 3x..."
                className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#294236]">
                Deskripsi
              </label>
              <textarea
                rows={3}
                value={pkgForm.deskripsi || ""}
                onChange={(e) => setPkgForm({ ...pkgForm, deskripsi: e.target.value })}
                className="w-full rounded-xl border border-[#A3AD98] bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPkgModalOpen(false)}
                className="rounded-xl border border-[#A3AD98] px-4 py-2 text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingPkg}
                className="rounded-xl bg-[#294236] px-6 py-2 text-xs font-bold text-[#F2EFEA] hover:bg-[#1e3128]"
              >
                {savingPkg ? "Menyimpan..." : "Simpan Paket"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
