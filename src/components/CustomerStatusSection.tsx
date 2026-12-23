import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  History,
  MessageCircle,
  Plane,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  User as UserIcon,
  Users,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  addRegistrationJamaah,
  deleteCustomerJamaah,
  fetchCustomerDashboard,
  updateCustomerProfile,
  type CustomerDashboardData,
  type JamaahDetail,
  type RegistrationItem,
  type RegistrationStatus,
} from "@/lib/api";
import { useAuthSession } from "@/lib/auth";
import UmrahRegistrationModal from "./UmrahRegistrationModal";

const FLOW_STEPS: {
  key: RegistrationStatus;
  label: string;
  desc: string;
}[] = [
  {
    key: "Menunggu",
    label: "Menunggu Verifikasi",
    desc: "Pendaftaran & data jamaah masuk sistem",
  },
  {
    key: "Diproses",
    label: "Sedang Diproses",
    desc: "Admin & CS memeriksa kelengkapan berkas",
  },
  {
    key: "Diterima",
    label: "Diterima / Dikonfirmasi",
    desc: "Siap bimbingan manasik & pengurusan visa",
  },
  {
    key: "Selesai",
    label: "Selesai",
    desc: "Rangkaian perjalanan ibadah terlaksana",
  },
];

function getStepIndex(status: RegistrationStatus): number {
  const idx = FLOW_STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

function StatusBadge({ status }: { status: RegistrationStatus }) {
  const styles: Record<RegistrationStatus, string> = {
    Menunggu: "bg-[#B4935A]/15 text-[#876a37] border-[#B4935A]/40",
    Diproses: "bg-[#A3AD98]/30 text-[#294236] border-[#A3AD98]",
    Diterima: "bg-[#294236] text-[#F2EFEA] border-[#294236]",
    Selesai: "bg-emerald-800 text-white border-emerald-900",
    Ditolak: "bg-red-100 text-red-800 border-red-300",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status === "Menunggu" ? "Menunggu Verifikasi" : status}
    </span>
  );
}

export default function CustomerStatusSection() {
  const { user, isCustomer } = useAuthSession();
  const [data, setData] = useState<CustomerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "pendaftaran" | "rekomendasi" | "profil"
  >("pendaftaran");

  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [preselectedPkgName, setPreselectedPkgName] = useState<string | undefined>();
  const [preselectedPkgId, setPreselectedPkgId] = useState<number | null>(null);
  const [selectedRecId, setSelectedRecId] = useState<number | null>(null);

  // Add jamaah inline modal/drawer state
  const [addingJamaahRegId, setAddingJamaahRegId] = useState<number | null>(null);
  const [newJamaah, setNewJamaah] = useState<JamaahDetail>({
    fullName: "",
    nik: "",
    gender: "L",
    birthPlace: "",
    birthDate: "",
    passportNumber: "",
    mahramName: "",
    address: "",
  });
  const [savingJamaah, setSavingJamaah] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    fullName: "",
    phone: "",
    gender: "" as "L" | "P" | "",
    birthDate: "",
    address: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const loadData = useCallback(async (showToast = false) => {
    if (!isCustomer) return;
    try {
      setLoading(true);
      const res = await fetchCustomerDashboard();
      setData(res);
      setProfileForm({
        fullName: res.profile.fullName || "",
        phone: res.profile.phone || "",
        gender: res.profile.gender || "",
        birthDate: res.profile.birthDate
          ? String(res.profile.birthDate).slice(0, 10)
          : "",
        address: res.profile.address || "",
      });
      if (showToast) {
        toast({
          title: "Status Berhasil Diperbarui",
          description: "Data pendaftaran Umrah Anda telah disinkronkan.",
        });
      }
    } catch {
      if (showToast) {
        toast({
          title: "Gagal Memperbarui Status",
          description: "Tidak dapat terhubung ke server. Silakan coba lagi.",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  }, [isCustomer]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    const handleRefresh = () => loadData();
    window.addEventListener("mda-registration-updated", handleRefresh);
    return () =>
      window.removeEventListener("mda-registration-updated", handleRefresh);
  }, [loadData]);

  if (!isCustomer || !user) {
    return null;
  }

  const registrations = data?.registrations || [];
  const recommendations = data?.recommendations || [];
  const totalJamaah = registrations.reduce(
    (sum, r) => sum + (r.jamaah?.length || 0),
    0
  );
  const latestReg = registrations[0] || null;

  const openRegisterModal = (opts?: {
    pkgName?: string;
    pkgId?: number | null;
    recId?: number | null;
  }) => {
    setPreselectedPkgName(opts?.pkgName);
    setPreselectedPkgId(opts?.pkgId ?? null);
    setSelectedRecId(opts?.recId ?? null);
    setRegisterModalOpen(true);
  };

  const handleAddJamaahSubmit = async (
    e: React.FormEvent,
    registrationId: number
  ) => {
    e.preventDefault();
    if (!newJamaah.fullName.trim()) return;
    try {
      setSavingJamaah(true);
      await addRegistrationJamaah(registrationId, newJamaah);
      toast({
        title: "Jamaah Ditambahkan",
        description: `${newJamaah.fullName} berhasil ditambahkan ke pendaftaran #${registrationId}.`,
      });
      setAddingJamaahRegId(null);
      setNewJamaah({
        fullName: "",
        nik: "",
        gender: "L",
        birthPlace: "",
        birthDate: "",
        passportNumber: "",
        mahramName: "",
        address: "",
      });
      loadData();
    } catch (error) {
      toast({
        title: "Gagal Menambah Jamaah",
        description:
          (error as { message?: string })?.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    } finally {
      setSavingJamaah(false);
    }
  };

  const handleDeleteJamaah = async (jamaahId: number, name: string) => {
    try {
      await deleteCustomerJamaah(jamaahId);
      toast({
        title: "Data Jamaah Dihapus",
        description: `${name} dihapus dari daftar jamaah.`,
      });
      loadData();
    } catch (error) {
      toast({
        title: "Tidak Dapat Menghapus",
        description:
          (error as { message?: string })?.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      await updateCustomerProfile(profileForm);
      toast({
        title: "Profil Diperbarui",
        description: "Data profil jamaah Anda telah disimpan.",
      });
      loadData();
    } catch (error) {
      toast({
        title: "Gagal Memperbarui Profil",
        description:
          (error as { message?: string })?.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const openWhatsAppWithRegistration = (reg: RegistrationItem) => {
    const message = `Assalamualaikum Customer Service PT Mudah dan Amanah Wisata Travelindo.

Saya ingin menanyakan progres pendaftaran Umrah saya:
- No. Pendaftaran: #REG-${String(reg.id).padStart(4, "0")}
- Nama Pelanggan: ${data?.profile.fullName || user.fullName}
- Paket Dipilih: ${reg.packageName}
- Status Saat Ini: ${reg.status}
- Jumlah Jamaah: ${reg.jamaah.length} orang

Mohon informasi langkah selanjutnya. Terima kasih.`;

    window.open(
      `https://wa.me/6282220020063?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="status-pendaftaran"
      className="relative overflow-hidden border-y border-[#A3AD98]/30 bg-[#F2EFEA] py-16 md:py-20"
    >
      {/* Subtle Decorative Islamic Geometric Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#B4935A]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#294236]/5 blur-3xl" />

      <div className="container relative mx-auto px-4">
        {/* Header Portal Pelanggan (Jewel Green Theme) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 overflow-hidden rounded-3xl bg-[#294236] p-6 text-[#F2EFEA] shadow-xl md:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B4935A]/50 bg-[#B4935A]/15 px-3.5 py-1 text-xs font-semibold text-[#E8E3DB]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B4935A]" />
                Portal Jamaah Terdaftar • بِسْمِ ٱللَّٰهِ
              </div>

              <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                Assalamu&apos;alaikum, {data?.profile.fullName || user.fullName}
              </h2>

              <p className="max-w-2xl text-sm leading-relaxed text-[#E8E3DB]/80">
                Pantau progres verifikasi pendaftaran Umrah Anda secara real-time,
                lengkapi data jamaah, atau lanjutkan pendaftaran dari paket pilihan Anda.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openRegisterModal()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B4935A] px-5 py-3 text-sm font-bold text-[#294236] shadow-md transition hover:bg-[#c3a26a]"
              >
                <Plus className="h-4 w-4" />
                Daftar Paket Umrah
              </button>

              <button
                type="button"
                onClick={() => loadData(true)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl border border-[#A3AD98]/50 bg-white/10 px-4 py-3 text-sm font-semibold text-[#F2EFEA] transition hover:bg-white/15"
              >
                <RefreshCw
                  className={`h-4 w-4 text-[#B4935A] ${loading ? "animate-spin" : ""}`}
                />
                Perbarui Status
              </button>
            </div>
          </div>

          {/* 4 Summary Metrics */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-[#A3AD98]">
                Total Pendaftaran
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {registrations.length}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-[#A3AD98]">
                Jamaah Terdaftar
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {totalJamaah} Orang
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-[#A3AD98]">
                Status Terakhir
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#B4935A]">
                {latestReg ? latestReg.status : "Belum Ada"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-[#A3AD98]">
                Riwayat Rekomendasi
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {recommendations.length}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("pendaftaran")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              activeTab === "pendaftaran"
                ? "bg-[#294236] text-[#F2EFEA] shadow-sm"
                : "border border-[#A3AD98]/50 bg-[#E8E3DB] text-[#294236] hover:bg-[#A3AD98]/30"
            }`}
          >
            <ClipboardCheck className="h-4 w-4 text-[#B4935A]" />
            Proses Pendaftaran ({registrations.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("rekomendasi")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              activeTab === "rekomendasi"
                ? "bg-[#294236] text-[#F2EFEA] shadow-sm"
                : "border border-[#A3AD98]/50 bg-[#E8E3DB] text-[#294236] hover:bg-[#A3AD98]/30"
            }`}
          >
            <History className="h-4 w-4 text-[#B4935A]" />
            Riwayat Rekomendasi ({recommendations.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("profil")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              activeTab === "profil"
                ? "bg-[#294236] text-[#F2EFEA] shadow-sm"
                : "border border-[#A3AD98]/50 bg-[#E8E3DB] text-[#294236] hover:bg-[#A3AD98]/30"
            }`}
          >
            <UserIcon className="h-4 w-4 text-[#B4935A]" />
            Profil Pelanggan
          </button>
        </div>

        {/* TAB 1: PROSES PENDAFTARAN UMRAH */}
        {activeTab === "pendaftaran" && (
          <div className="space-y-6">
            {loading ? (
              <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-12 text-center text-[#294236]/70">
                Memuat progres pendaftaran Umrah Anda...
              </div>
            ) : registrations.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#A3AD98] bg-[#E8E3DB] p-10 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#294236] text-[#B4935A]">
                  <Plane className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#294236]">
                  Anda Belum Memiliki Pendaftaran Umrah
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm text-[#294236]/75">
                  Pilih paket Umrah terbaik kami atau gunakan fitur rekomendasi Decision
                  Tree di bawah untuk menemukan paket yang paling sesuai, lalu ajukan
                  pendaftaran jamaah Anda.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openRegisterModal()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#294236] px-6 py-3 text-sm font-bold text-[#F2EFEA] shadow-md transition hover:bg-[#1e3128]"
                  >
                    <Plus className="h-4 w-4 text-[#B4935A]" />
                    Daftar Paket Sekarang
                  </button>
                  <a
                    href="#rekomendasi"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#294236]/30 bg-[#F2EFEA] px-6 py-3 text-sm font-semibold text-[#294236] transition hover:bg-[#A3AD98]/25"
                  >
                    <Sparkles className="h-4 w-4 text-[#B4935A]" />
                    Cari Rekomendasi Paket
                  </a>
                </div>
              </div>
            ) : (
              registrations.map((reg, regIdx) => {
                const currentStep = getStepIndex(reg.status);
                const isRejected = reg.status === "Ditolak";
                const canEditJamaah = ["Menunggu", "Diproses"].includes(reg.status);

                return (
                  <motion.div
                    key={reg.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: regIdx * 0.08, ease: "easeOut" }}
                    className="overflow-hidden rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] shadow-sm"
                  >
                    {/* Top Row */}
                    <div className="flex flex-col justify-between gap-4 border-b border-[#A3AD98]/30 bg-white/50 p-6 md:flex-row md:items-center">
                      <div>
                        <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                          <span className="rounded-lg bg-[#294236] px-2.5 py-0.5 text-xs font-bold text-[#B4935A]">
                            #REG-{String(reg.id).padStart(4, "0")}
                          </span>
                          <StatusBadge status={reg.status} />
                          <span className="text-xs text-[#294236]/65">
                            Didaftarkan pada{" "}
                            {new Date(reg.registeredAt).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#294236]">
                          {reg.packageName}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-4 text-sm text-[#294236]/75">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-[#B4935A]" />
                            {reg.duration || "9 Hari"}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 text-[#B4935A]" />
                            Berangkat:{" "}
                            {reg.departureDate
                              ? new Date(reg.departureDate).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "Sesuai Jadwal"}
                          </span>
                          <span className="font-bold text-[#294236]">
                            Rp{Number(reg.price).toLocaleString("id-ID")} / pax
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openWhatsAppWithRegistration(reg)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#294236] px-4 py-2.5 text-xs font-bold text-[#F2EFEA] transition hover:bg-[#1e3128]"
                        >
                          <MessageCircle className="h-4 w-4 text-[#B4935A]" />
                          Hubungi CS via WhatsApp
                        </button>
                      </div>
                    </div>

                    {/* Stepper Progress Bar */}
                    <div className="p-6">
                      <h4 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#294236]/80">
                        <FileCheck2 className="h-4 w-4 text-[#B4935A]" />
                        Tahapan Proses Pendaftaran Umrah
                      </h4>

                      {isRejected ? (
                        <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                            <div>
                              <p className="font-bold">
                                Pendaftaran Memerlukan Peninjauan / Ditolak
                              </p>
                              <p className="mt-1 text-red-800">
                                {reg.adminNote ||
                                  "Silakan hubungi Customer Service kami melalui WhatsApp untuk informasi lebih lanjut."}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          {FLOW_STEPS.map((step, i) => {
                            const completed = i < currentStep;
                            const active = i === currentStep;

                            return (
                              <div
                                key={step.key}
                                className={`relative rounded-2xl border p-4 transition ${
                                  active
                                    ? "border-[#B4935A] bg-[#294236] text-[#F2EFEA] shadow-md"
                                    : completed
                                    ? "border-[#294236]/30 bg-[#F2EFEA] text-[#294236]"
                                    : "border-[#A3AD98]/35 bg-[#F2EFEA]/50 text-[#294236]/55"
                                }`}
                              >
                                <div className="mb-2 flex items-center justify-between">
                                  <span
                                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                      active
                                        ? "bg-[#B4935A] text-[#294236]"
                                        : completed
                                        ? "bg-[#294236] text-[#F2EFEA]"
                                        : "bg-[#A3AD98]/40 text-[#294236]"
                                    }`}
                                  >
                                    {completed ? (
                                      <CheckCircle2 className="h-4 w-4" />
                                    ) : (
                                      i + 1
                                    )}
                                  </span>
                                  {active && (
                                    <span className="rounded-full bg-[#B4935A]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#B4935A]">
                                      Tahap Saat Ini
                                    </span>
                                  )}
                                </div>
                                <p className="font-bold text-sm">{step.label}</p>
                                <p
                                  className={`mt-1 text-xs leading-relaxed ${
                                    active ? "text-[#E8E3DB]/80" : "opacity-75"
                                  }`}
                                >
                                  {step.desc}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Catatan Admin */}
                      {reg.adminNote && !isRejected && (
                        <div className="mt-4 rounded-xl border border-[#B4935A]/40 bg-[#F2EFEA] p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#B4935A]">
                            Catatan dari Tim Admin / CS
                          </p>
                          <p className="mt-1 text-sm text-[#294236]">
                            {reg.adminNote}
                          </p>
                        </div>
                      )}

                      {/* Data Jamaah Terdaftar */}
                      <div className="mt-6 rounded-2xl border border-[#A3AD98]/40 bg-[#F2EFEA] p-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <h5 className="flex items-center gap-2 font-display text-lg font-bold text-[#294236]">
                            <Users className="h-4 w-4 text-[#B4935A]" />
                            Daftar Jamaah ({reg.jamaah.length} Orang)
                          </h5>
                          {canEditJamaah && (
                            <button
                              type="button"
                              onClick={() =>
                                setAddingJamaahRegId(
                                  addingJamaahRegId === reg.id ? null : reg.id
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3AD98]/35 px-3.5 py-2 text-xs font-bold text-[#294236] transition hover:bg-[#A3AD98]/60"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Tambah Jamaah
                            </button>
                          )}
                        </div>

                        {addingJamaahRegId === reg.id && (
                          <form
                            onSubmit={(e) => handleAddJamaahSubmit(e, reg.id)}
                            className="mb-4 grid gap-3 rounded-xl border border-[#B4935A]/40 bg-white/80 p-4 sm:grid-cols-2"
                          >
                            <div className="sm:col-span-2">
                              <input
                                type="text"
                                required
                                value={newJamaah.fullName}
                                onChange={(e) =>
                                  setNewJamaah({
                                    ...newJamaah,
                                    fullName: e.target.value,
                                  })
                                }
                                placeholder="Nama lengkap jamaah *"
                                className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA] px-3 py-2 text-sm text-[#294236]"
                              />
                            </div>
                            <input
                              type="text"
                              value={newJamaah.nik || ""}
                              onChange={(e) =>
                                setNewJamaah({ ...newJamaah, nik: e.target.value })
                              }
                              placeholder="NIK (16 digit)"
                              className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA] px-3 py-2 text-sm text-[#294236]"
                            />
                            <select
                              value={newJamaah.gender || "L"}
                              onChange={(e) =>
                                setNewJamaah({
                                  ...newJamaah,
                                  gender: e.target.value as "L" | "P",
                                })
                              }
                              className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA] px-3 py-2 text-sm text-[#294236]"
                            >
                              <option value="L">Laki-laki</option>
                              <option value="P">Perempuan</option>
                            </select>
                            <input
                              type="text"
                              value={newJamaah.passportNumber || ""}
                              onChange={(e) =>
                                setNewJamaah({
                                  ...newJamaah,
                                  passportNumber: e.target.value,
                                })
                              }
                              placeholder="No. Paspor (opsional)"
                              className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA] px-3 py-2 text-sm text-[#294236]"
                            />
                            <input
                              type="text"
                              value={newJamaah.mahramName || ""}
                              onChange={(e) =>
                                setNewJamaah({
                                  ...newJamaah,
                                  mahramName: e.target.value,
                                })
                              }
                              placeholder="Nama Mahram (opsional)"
                              className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA] px-3 py-2 text-sm text-[#294236]"
                            />
                            <div className="flex justify-end gap-2 sm:col-span-2">
                              <button
                                type="button"
                                onClick={() => setAddingJamaahRegId(null)}
                                className="rounded-lg px-3 py-2 text-xs font-semibold text-[#294236]/70"
                              >
                                Batal
                              </button>
                              <button
                                type="submit"
                                disabled={savingJamaah}
                                className="rounded-lg bg-[#294236] px-4 py-2 text-xs font-bold text-white"
                              >
                                {savingJamaah ? "Menyimpan..." : "Simpan Jamaah"}
                              </button>
                            </div>
                          </form>
                        )}

                        {reg.jamaah.length === 0 ? (
                          <p className="text-sm text-[#294236]/65">
                            Belum ada detail jamaah tercatat.
                          </p>
                        ) : (
                          <div className="grid gap-3 md:grid-cols-2">
                            {reg.jamaah.map((j, jIdx) => (
                              <div
                                key={j.id || jIdx}
                                className="flex items-start justify-between gap-3 rounded-xl border border-[#A3AD98]/30 bg-white/70 p-3.5"
                              >
                                <div className="space-y-1 text-xs">
                                  <p className="text-sm font-bold text-[#294236]">
                                    {jIdx + 1}. {j.fullName}
                                  </p>
                                  <p className="text-[#294236]/75">
                                    NIK: {j.nik || "-"} • JK:{" "}
                                    {j.gender === "P"
                                      ? "Perempuan"
                                      : j.gender === "L"
                                      ? "Laki-laki"
                                      : "-"}
                                  </p>
                                  <p className="text-[#294236]/75">
                                    Paspor: {j.passportNumber || "Belum dilengkapi"}{" "}
                                    {j.mahramName ? `• Mahram: ${j.mahramName}` : ""}
                                  </p>
                                </div>
                                {canEditJamaah && j.id && reg.jamaah.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteJamaah(j.id!, j.fullName)
                                    }
                                    title="Hapus jamaah"
                                    className="rounded-lg p-1.5 text-red-700 transition hover:bg-red-50"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: RIWAYAT REKOMENDASI */}
        {activeTab === "rekomendasi" && (
          <div className="rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-6">
            {recommendations.length === 0 ? (
              <div className="py-10 text-center">
                <Sparkles className="mx-auto mb-3 h-8 w-8 text-[#B4935A]" />
                <h4 className="font-display text-xl font-bold text-[#294236]">
                  Belum Ada Riwayat Rekomendasi
                </h4>
                <p className="mt-1 text-sm text-[#294236]/70">
                  Gunakan fitur Rekomendasi Paket di bawah ini untuk menyimpan hasil
                  rekomendasi Decision Tree ke akun Anda.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#A3AD98]/40 bg-[#F2EFEA] p-5"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#B4935A]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#294236]">
                          {rec.status}
                        </span>
                        <span className="text-xs text-[#294236]/60">
                          {new Date(rec.createdAt).toLocaleDateString("id-ID")}
                        </span>
                      </div>
                      <h4 className="font-display text-lg font-bold text-[#294236]">
                        {rec.packageName || rec.resultName || "Paket Umrah"}
                      </h4>
                      <div className="mt-2 space-y-1 text-xs text-[#294236]/75">
                        <p>Anggaran: {rec.budget || "-"}</p>
                        <p>Durasi: {rec.duration || "-"}</p>
                        <p>Tujuan: {rec.destination || "Makkah & Madinah"}</p>
                      </div>
                    </div>

                    {rec.status !== "Menjadi Pendaftaran" && (
                      <button
                        type="button"
                        onClick={() =>
                          openRegisterModal({
                            pkgName: rec.packageName || rec.resultName || undefined,
                            pkgId: rec.packageId,
                            recId: rec.id,
                          })
                        }
                        className="mt-4 w-full rounded-xl bg-[#294236] py-2.5 text-xs font-bold text-[#F2EFEA] transition hover:bg-[#1e3128]"
                      >
                        Daftarkan Paket Ini
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROFIL PELANGGAN */}
        {activeTab === "profil" && (
          <form
            onSubmit={handleSaveProfile}
            className="rounded-3xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-6 md:p-8"
          >
            <h3 className="mb-1 font-display text-2xl font-bold text-[#294236]">
              Profil Akun Pelanggan
            </h3>
            <p className="mb-6 text-sm text-[#294236]/70">
              Lengkapi data profil Anda untuk mempermudah komunikasi dan verifikasi.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#294236]">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.fullName}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, fullName: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A3AD98]/60 bg-[#F2EFEA] px-4 py-2.5 text-sm text-[#294236]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#294236]">
                  No. WhatsApp / HP
                </label>
                <input
                  type="tel"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A3AD98]/60 bg-[#F2EFEA] px-4 py-2.5 text-sm text-[#294236]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#294236]">
                  Jenis Kelamin
                </label>
                <select
                  value={profileForm.gender}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      gender: e.target.value as "L" | "P" | "",
                    })
                  }
                  className="w-full rounded-xl border border-[#A3AD98]/60 bg-[#F2EFEA] px-4 py-2.5 text-sm text-[#294236]"
                >
                  <option value="">-- Pilih --</option>
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#294236]">
                  Tanggal Lahir
                </label>
                <input
                  type="date"
                  value={profileForm.birthDate}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, birthDate: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A3AD98]/60 bg-[#F2EFEA] px-4 py-2.5 text-sm text-[#294236]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#294236]">
                  Alamat Lengkap
                </label>
                <textarea
                  rows={3}
                  value={profileForm.address}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, address: e.target.value })
                  }
                  placeholder="Masukkan alamat lengkap Anda"
                  className="w-full rounded-xl border border-[#A3AD98]/60 bg-[#F2EFEA] px-4 py-2.5 text-sm text-[#294236]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-xl bg-[#294236] px-6 py-3 text-sm font-bold text-[#F2EFEA] transition hover:bg-[#1e3128] disabled:opacity-60"
              >
                {savingProfile ? "Menyimpan..." : "Simpan Perubahan Profil"}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Registration Modal */}
      <UmrahRegistrationModal
        open={registerModalOpen}
        onOpenChange={setRegisterModalOpen}
        preselectedPackageName={preselectedPkgName}
        preselectedPackageId={preselectedPkgId}
        recommendationId={selectedRecId}
        onSuccess={loadData}
      />
    </section>
  );
}
