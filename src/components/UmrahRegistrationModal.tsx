import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import {
  createCustomerRegistration,
  fetchActivePackages,
  type JamaahDetail,
  type PackageItem,
} from "@/lib/api";
import { getAuthUser } from "@/lib/auth";
import { Calendar, CheckCircle2, Plus, Trash2, Users } from "lucide-react";

interface UmrahRegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedPackageName?: string;
  preselectedPackageId?: number | null;
  recommendationId?: number | null;
  onSuccess?: () => void;
}

const emptyJamaah = (): JamaahDetail => ({
  fullName: "",
  nik: "",
  gender: "L",
  birthPlace: "",
  birthDate: "",
  address: "",
  passportNumber: "",
  passportExpiry: "",
  mahramName: "",
});

export default function UmrahRegistrationModal({
  open,
  onOpenChange,
  preselectedPackageName,
  preselectedPackageId,
  recommendationId = null,
  onSuccess,
}: UmrahRegistrationModalProps) {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [loadingPackages, setLoadingPackages] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<number | "">("");
  const [jamaahList, setJamaahList] = useState<JamaahDetail[]>([emptyJamaah()]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;

    const user = getAuthUser();
    setJamaahList([
      {
        ...emptyJamaah(),
        fullName: user?.fullName || "",
      },
    ]);

    const loadPackages = async () => {
      try {
        setLoadingPackages(true);
        const list = await fetchActivePackages();
        setPackages(list);

        if (preselectedPackageId) {
          setSelectedPackageId(preselectedPackageId);
        } else if (preselectedPackageName) {
          const matched = list.find(
            (p) =>
              p.namaPaket.toLowerCase() ===
              preselectedPackageName.toLowerCase().replace("bussiness", "business")
          );
          if (matched) {
            setSelectedPackageId(matched.id);
          } else if (list.length > 0) {
            setSelectedPackageId(list[0].id);
          }
        } else if (list.length > 0) {
          setSelectedPackageId(list[0].id);
        }
      } catch {
        toast({
          title: "Gagal memuat paket",
          description: "Pastikan server backend aktif untuk mendaftar paket.",
          variant: "destructive",
        });
      } finally {
        setLoadingPackages(false);
      }
    };

    loadPackages();
  }, [open, preselectedPackageId, preselectedPackageName]);

  const selectedPkg = packages.find((p) => p.id === selectedPackageId);

  const updateJamaahField = (
    index: number,
    field: keyof JamaahDetail,
    value: string
  ) => {
    setJamaahList((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const addJamaahRow = () => {
    setJamaahList((prev) => [...prev, emptyJamaah()]);
  };

  const removeJamaahRow = (index: number) => {
    if (jamaahList.length <= 1) return;
    setJamaahList((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!selectedPackageId) {
      toast({
        title: "Pilih Paket Umrah",
        description: "Silakan pilih paket umrah yang ingin didaftarkan.",
        variant: "destructive",
      });
      return;
    }

    const invalidIndex = jamaahList.findIndex((j) => !j.fullName.trim());
    if (invalidIndex !== -1) {
      toast({
        title: "Data Jamaah Belum Lengkap",
        description: `Nama lengkap Jamaah #${invalidIndex + 1} wajib diisi.`,
        variant: "destructive",
      });
      return;
    }

    try {
      setSubmitting(true);
      await createCustomerRegistration({
        packageId: Number(selectedPackageId),
        jamaahList,
        recommendationId,
      });

      toast({
        title: "Pendaftaran Berhasil Dikirim!",
        description:
          "Data pendaftaran dan jamaah Anda berstatus Menunggu Verifikasi oleh tim kami.",
      });

      window.dispatchEvent(new Event("mda-registration-updated"));
      onOpenChange(false);
      onSuccess?.();
    } catch (error) {
      const msg =
        (error as { message?: string })?.message ||
        "Terjadi kesalahan saat menyimpan pendaftaran.";
      toast({
        title: "Pendaftaran Gagal",
        description: msg,
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-[#A3AD98]/40 bg-[#F2EFEA] text-[#294236]">
        <DialogHeader>
          <div className="mb-1 inline-flex w-fit items-center gap-2 rounded-full bg-[#294236] px-3 py-1 text-xs font-semibold text-[#E8E3DB]">
            <span>Pendaftaran Ibadah Umrah</span>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-[#294236]">
            Formulir Pendaftaran Paket &amp; Data Jamaah
          </DialogTitle>
          <DialogDescription className="text-[#294236]/70">
            Lengkapi pilihan paket dan data diri jamaah. Status pendaftaran dapat langsung
            dipantau pada halaman Beranda Anda.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-6">
          {/* Pilihan Paket */}
          <div className="rounded-2xl border border-[#A3AD98]/40 bg-[#E8E3DB] p-4">
            <label className="mb-2 block text-sm font-semibold text-[#294236]">
              Pilih Paket Umrah
            </label>
            {loadingPackages ? (
              <p className="text-sm text-[#294236]/60">Memuat daftar paket...</p>
            ) : (
              <select
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(Number(e.target.value))}
                required
                className="w-full rounded-xl border border-[#A3AD98]/60 bg-[#F2EFEA] px-4 py-3 text-sm font-medium text-[#294236] outline-none focus:border-[#294236]"
              >
                <option value="" disabled>
                  -- Pilih Paket Umrah --
                </option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.namaPaket} ({pkg.durasi}) — Rp
                    {Number(pkg.harga).toLocaleString("id-ID")}
                  </option>
                ))}
              </select>
            )}

            {selectedPkg && (
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#294236]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#B4935A]" />
                  Keberangkatan:{" "}
                  {selectedPkg.tanggalKeberangkatan
                    ? new Date(selectedPkg.tanggalKeberangkatan).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Menyesuaikan jadwal"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#B4935A]" />
                  Kuota tersedia: {selectedPkg.kuota ?? "-"} jamaah
                </span>
              </div>
            )}
          </div>

          {/* Data Jamaah */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-display text-lg font-bold text-[#294236]">
                  Data Jamaah ({jamaahList.length} Orang)
                </h4>
                <p className="text-xs text-[#294236]/65">
                  Anda dapat mendaftarkan lebih dari 1 jamaah sekaligus dalam satu pendaftaran.
                </p>
              </div>
              <button
                type="button"
                onClick={addJamaahRow}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#294236]/30 bg-[#E8E3DB] px-3 py-2 text-xs font-semibold text-[#294236] transition hover:bg-[#A3AD98]/30"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Jamaah
              </button>
            </div>

            {jamaahList.map((jamaah, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#A3AD98]/40 bg-white/75 p-4 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[#A3AD98]/25 pb-2">
                  <span className="text-sm font-bold text-[#294236]">
                    Jamaah #{idx + 1}
                  </span>
                  {jamaahList.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeJamaahRow(idx)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Nama Lengkap (sesuai KTP/Paspor) *
                    </label>
                    <input
                      type="text"
                      required
                      value={jamaah.fullName}
                      onChange={(e) =>
                        updateJamaahField(idx, "fullName", e.target.value)
                      }
                      placeholder="Contoh: H. Ahmad Fauzi"
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      NIK
                    </label>
                    <input
                      type="text"
                      value={jamaah.nik || ""}
                      onChange={(e) => updateJamaahField(idx, "nik", e.target.value)}
                      placeholder="16 digit NIK"
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Jenis Kelamin
                    </label>
                    <select
                      value={jamaah.gender || "L"}
                      onChange={(e) => updateJamaahField(idx, "gender", e.target.value)}
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    >
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Tempat Lahir
                    </label>
                    <input
                      type="text"
                      value={jamaah.birthPlace || ""}
                      onChange={(e) =>
                        updateJamaahField(idx, "birthPlace", e.target.value)
                      }
                      placeholder="Kota kelahiran"
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Tanggal Lahir
                    </label>
                    <input
                      type="date"
                      value={jamaah.birthDate || ""}
                      onChange={(e) =>
                        updateJamaahField(idx, "birthDate", e.target.value)
                      }
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      No. Paspor (jika sudah ada)
                    </label>
                    <input
                      type="text"
                      value={jamaah.passportNumber || ""}
                      onChange={(e) =>
                        updateJamaahField(idx, "passportNumber", e.target.value)
                      }
                      placeholder="Opsional"
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Masa Berlaku Paspor
                    </label>
                    <input
                      type="date"
                      value={jamaah.passportExpiry || ""}
                      onChange={(e) =>
                        updateJamaahField(idx, "passportExpiry", e.target.value)
                      }
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Nama Mahram (jika ada)
                    </label>
                    <input
                      type="text"
                      value={jamaah.mahramName || ""}
                      onChange={(e) =>
                        updateJamaahField(idx, "mahramName", e.target.value)
                      }
                      placeholder="Opsional"
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#294236]">
                      Alamat Domisili
                    </label>
                    <input
                      type="text"
                      value={jamaah.address || ""}
                      onChange={(e) =>
                        updateJamaahField(idx, "address", e.target.value)
                      }
                      placeholder="Alamat lengkap"
                      className="w-full rounded-lg border border-[#A3AD98]/50 bg-[#F2EFEA]/60 px-3 py-2 text-sm text-[#294236] outline-none focus:border-[#294236]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-xl border border-[#A3AD98] bg-transparent px-5 py-3 text-sm font-semibold text-[#294236] transition hover:bg-[#E8E3DB]"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting || loadingPackages}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#294236] px-6 py-3 text-sm font-bold text-[#F2EFEA] shadow-md transition hover:bg-[#1e3128] disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4 text-[#B4935A]" />
              {submitting ? "Menyimpan Pendaftaran..." : "Kirim Pendaftaran Umrah"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
