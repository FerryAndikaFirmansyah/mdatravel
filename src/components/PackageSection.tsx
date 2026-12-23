"use client";

import {
    MorphingDialog,
    MorphingDialogTrigger,
    MorphingDialogContainer,
    MorphingDialogContent,
    MorphingDialogImage,
    MorphingDialogTitle,
    MorphingDialogSubtitle,
    MorphingDialogDescription,
    MorphingDialogClose,
} from "@/components/ui/morphing-dialog";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { umrahPackages } from "@/data/packages";
import { useAuthSession } from "@/lib/auth";
import { toast } from "@/hooks/use-toast";
import UmrahRegistrationModal from "@/components/UmrahRegistrationModal";
import { Plus, Plane, Hotel, MapPin, Users, Clock, ClipboardCheck } from "lucide-react";

const formatLabel = (value: string) => {
    const labels: Record<string, string> = {
        economy: "Economy",
        premium: "Premium",
        business: "Business Class",
        far: "Jarak Jauh",
        near: "Dekat",
        "very-near": "Sangat Dekat",
        quad: "Quad (4 Orang)",
        triple: "Triple (3 Orang)",
        double: "Double (2 Orang)",
        suite: "Suite",
        garuda: "Garuda Indonesia",
        saudia: "Saudia",
        qatar: "Qatar Airways",
        emirates: "Emirates",
        turkish: "Turkish Airlines",
        jakarta: "Jakarta",
        surabaya: "Surabaya",
        medan: "Medan",
        makassar: "Makassar",
        solo: "Solo",
    };

    return labels[value] ?? value;
};

const getPackageImage = (id: string) => {
    const images: Record<string, string> = {
        "umrah-hemat": "/images/detail_paket/umrah-hemat.jpg",
        "umrah-reguler": "/images/detail_paket/umrah-reguler.jpg",
        "umrah-reguler-plus": "/images/detail_paket/umrah-reguler-plus.jpg",
        "umrah-comfort": "/images/detail_paket/umrah-comfort.jpg",
        "umrah-comfort-plus": "/images/detail_paket/umrah-comfort-plus.jpg",
        "umrah-premium": "/images/detail_paket/umrah-premium-plus.jpg",
        "umrah-premium-plus": "/images/detail_paket/umrah-premium-plus.jpg",
        "umrah-vip": "/images/detail_paket/umrah-vip.jpg",
        "umrah-business-class": "/images/detail_paket/umrah-business-class.jpg",
        "umrah-ramadhan": "/images/detail_paket/umrah-ramadhan.jpg",
    };

    return images[id] ?? "/images/regular-umrah.jpg";
};

const getFacilityLabel = (facility: string) => {
    const labels: Record<string, string> = {
        "direct-flight": "Penerbangan Langsung",
        "kereta-cepat": "Kereta Cepat",
        "city-tour": "City Tour",
        "pembimbing-ibadah": "Pembimbing Ibadah",
        "makan-3x": "Makan 3 Kali Sehari",
    };

    return labels[facility] ?? facility;
};

export default function PackagesSection() {
    const navigate = useNavigate();
    const { isCustomer } = useAuthSession();
    const [registerModalOpen, setRegisterModalOpen] = useState(false);
    const [selectedPackageName, setSelectedPackageName] = useState<string | undefined>();

    const handleRegisterPackage = (packageName: string) => {
        if (!isCustomer) {
            toast({
                title: "Silakan Masuk Terlebih Dahulu",
                description: "Login sebagai pelanggan untuk mendaftar paket Umrah dan memantau statusnya.",
            });
            navigate("/login");
            return;
        }
        setSelectedPackageName(packageName);
        setRegisterModalOpen(true);
    };

    return (
        <section id="packages" className="bg-background py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6">
                {/* SECTION HEADING */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-12 text-center"
                >
                    <p className="mb-3 font-ui text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                        Pilihan Perjalanan
                    </p>

                    <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                        Our Umrah Packages
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-muted-foreground md:text-base">
                        Temukan pilihan paket Umrah dengan berbagai fasilitas,
                        durasi perjalanan, dan layanan yang dapat disesuaikan
                        dengan kebutuhan Anda.
                    </p>
                </motion.div>

                {/* PACKAGE CARDS */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {umrahPackages.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 36, scale: 0.96 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.5,
                                delay: (idx % 3) * 0.1,
                                ease: "easeOut",
                            }}
                            whileHover={{ y: -6 }}
                        >
                        <MorphingDialog
                            transition={{
                                type: "spring",
                                bounce: 0.05,
                                duration: 0.3,
                            }}
                        >
                            {/* CARD TRIGGER */}
                            <MorphingDialogTrigger className="group w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm transition-shadow hover:shadow-lg">
                                <div className="relative overflow-hidden">
                                    <MorphingDialogImage
                                        src={getPackageImage(item.id)}
                                        alt={item.name}
                                        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-ui text-xs font-semibold capitalize text-green-dark backdrop-blur-sm">
                                        {item.programType}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-3 p-5">
                                    <div className="min-w-0">
                                        <h3 className="font-display text-lg font-bold text-foreground">
                                            {item.name}
                                        </h3>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {item.durationLabel} · Hotel Bintang {item.hotelStar}
                                        </p>

                                        <p className="mt-3 font-bold text-green-dark">
                                            {item.priceLabel}
                                        </p>
                                    </div>

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-white">
                                        <Plus className="h-5 w-5" />
                                    </div>
                                </div>
                            </MorphingDialogTrigger>

                            {/* DIALOG */}
                            <MorphingDialogContainer>
                                <MorphingDialogContent className="pointer-events-auto relative mx-4 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl">
                                    <div className="relative">
                                        <MorphingDialogImage
                                            src={getPackageImage(item.id)}
                                            alt={item.name}
                                            className="h-64 w-full object-cover"
                                        />

                                        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-green-dark backdrop-blur-sm">
                                            {item.programType}
                                        </span>
                                    </div>

                                    <div className="p-6">
                                        <MorphingDialogTitle className="font-display text-2xl font-bold text-foreground">
                                            {item.name}
                                        </MorphingDialogTitle>

                                        <MorphingDialogSubtitle className="mt-2 text-lg font-bold text-gold">
                                            {item.priceLabel}
                                        </MorphingDialogSubtitle>

                                        <MorphingDialogDescription disableLayoutAnimation>
                                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                                Pilihan perjalanan Umrah dengan durasi{" "}
                                                {item.durationLabel.toLowerCase()} dan
                                                fasilitas yang disesuaikan dengan kategori
                                                paket {item.programType}.
                                            </p>

                                            {/* PACKAGE HIGHLIGHTS */}
                                            <div className="mt-6">
                                                <h4 className="mb-3 font-semibold text-foreground">
                                                    Keunggulan Paket
                                                </h4>

                                                <ul className="space-y-2">
                                                    {item.highlights.map((highlight) => (
                                                        <li
                                                            key={highlight}
                                                            className="flex gap-2 text-sm text-muted-foreground"
                                                        >
                                                            <span className="text-gold">✓</span>
                                                            {highlight}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* PACKAGE INFORMATION */}
                                            <div className="mt-6 grid grid-cols-2 gap-3">
                                                <div className="rounded-xl bg-muted/50 p-3">
                                                    <Clock className="mb-2 h-5 w-5 text-gold" />
                                                    <p className="text-xs text-muted-foreground">
                                                        Durasi
                                                    </p>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        {item.durationLabel}
                                                    </p>
                                                </div>

                                                <div className="rounded-xl bg-muted/50 p-3">
                                                    <Hotel className="mb-2 h-5 w-5 text-gold" />
                                                    <p className="text-xs text-muted-foreground">
                                                        Akomodasi
                                                    </p>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        Hotel Bintang {item.hotelStar}
                                                    </p>
                                                </div>

                                                <div className="rounded-xl bg-muted/50 p-3">
                                                    <Plane className="mb-2 h-5 w-5 text-gold" />
                                                    <p className="text-xs text-muted-foreground">
                                                        Maskapai
                                                    </p>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        {formatLabel(item.airline)}
                                                    </p>
                                                </div>

                                                <div className="rounded-xl bg-muted/50 p-3">
                                                    <Users className="mb-2 h-5 w-5 text-gold" />
                                                    <p className="text-xs text-muted-foreground">
                                                        Tipe Kamar
                                                    </p>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        {formatLabel(item.roomType)}
                                                    </p>
                                                </div>

                                                <div className="col-span-2 rounded-xl bg-muted/50 p-3">
                                                    <MapPin className="mb-2 h-5 w-5 text-gold" />
                                                    <p className="text-xs text-muted-foreground">
                                                        Kota Keberangkatan
                                                    </p>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        {formatLabel(item.departureCity)}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* FACILITIES */}
                                            <div className="mt-6">
                                                <h4 className="mb-3 font-semibold text-foreground">
                                                    Fasilitas Paket
                                                </h4>

                                                <div className="flex flex-wrap gap-2">
                                                    {item.facilities.map((facility) => (
                                                        <span
                                                            key={facility}
                                                            className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground"
                                                        >
                                                            {getFacilityLabel(facility)}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </MorphingDialogDescription>

                                        {/* CTA */}
                                        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                                            <button
                                                type="button"
                                                onClick={() => handleRegisterPackage(item.name)}
                                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#294236] px-6 py-3.5 font-semibold text-[#F2EFEA] transition hover:bg-[#1e3128]"
                                            >
                                                <ClipboardCheck className="h-4 w-4 text-[#B4935A]" />
                                                Daftar Paket Ini
                                            </button>
                                            <a
                                                href={`https://wa.me/6282220020063?text=${encodeURIComponent(
                                                    `Halo MDA Travel, saya tertarik dengan paket ${item.name} (${item.priceLabel}). Mohon informasi lebih lanjut.`
                                                )}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex flex-1 items-center justify-center rounded-xl bg-gold px-6 py-3.5 font-semibold text-white transition hover:opacity-90"
                                            >
                                                Hubungi Kami
                                            </a>
                                        </div>
                                    </div>

                                    <MorphingDialogClose className="right-4 top-4 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70" />
                                </MorphingDialogContent>
                            </MorphingDialogContainer>
                        </MorphingDialog>
                        </motion.div>
                    ))}
                </div>
            </div>

            <UmrahRegistrationModal
                open={registerModalOpen}
                onOpenChange={setRegisterModalOpen}
                preselectedPackageName={selectedPackageName}
            />
        </section>
    );
}
