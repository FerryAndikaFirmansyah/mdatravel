"use client";

import { ChevronDown, Search } from "lucide-react";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "motion/react";
import { useMemo, useState } from "react";

export interface FaqSearchableProps {
    description?: string;
    faqs?: Array<{
        question: string;
        answer: string;
    }>;
    noResultsText?: string;
    searchPlaceholder?: string;
    title?: string;
}

const defaultFaqs = [
    {
        question: "Bagaimana cara memilih paket Umrah yang sesuai?",
        answer:
            "Anda dapat melihat berbagai pilihan paket Umrah yang tersedia melalui website kami. Setiap paket memiliki perbedaan harga, durasi perjalanan, fasilitas hotel, dan layanan yang ditawarkan. Jika masih ragu, tim kami siap membantu memberikan rekomendasi sesuai kebutuhan dan anggaran Anda.",
    },
    {
        question: "Apa saja fasilitas yang termasuk dalam paket Umrah?",
        answer:
            "Setiap paket memiliki fasilitas yang berbeda sesuai dengan kategori yang dipilih. Secara umum, fasilitas dapat mencakup tiket pesawat pulang-pergi, akomodasi hotel, pengurusan visa Umrah, konsumsi, perlengkapan ibadah, serta pendampingan selama perjalanan. Silakan periksa detail masing-masing paket untuk mengetahui fasilitas lengkapnya.",
    },
    {
        question: "Apakah saya bisa mendapatkan rekomendasi paket Umrah?",
        answer:
            "Tentu. Anda dapat menggunakan fitur rekomendasi paket Umrah pada website kami. Cukup masukkan preferensi perjalanan sesuai kebutuhan, kemudian sistem akan membantu memberikan rekomendasi kategori paket yang sesuai.",
    },
    {
        question: "Apakah saya harus membuat akun untuk melihat paket Umrah?",
        answer:
            "Tidak. Anda dapat melihat seluruh pilihan paket dan menggunakan fitur rekomendasi tanpa harus membuat akun. Namun, dengan mendaftar sebagai anggota, Anda dapat menikmati fitur tambahan seperti pendaftaran paket, pengisian data jamaah, dan pemantauan status pendaftaran.",
    },
    {
        question: "Bagaimana cara mendaftar paket Umrah?",
        answer:
            "Pilih paket Umrah yang Anda inginkan, kemudian ikuti proses pendaftaran melalui website. Jika sudah memiliki akun, Anda dapat mengisi formulir pendaftaran dan data jamaah secara langsung. Setelah data dikirimkan, tim kami akan melakukan pemeriksaan dan menghubungi Anda untuk proses selanjutnya.",
    },
    {
        question: "Bagaimana cara menghubungi tim MDA Travel?",
        answer:
            "Anda dapat menghubungi tim kami melalui WhatsApp atau formulir kontak yang tersedia di website. Tim kami siap membantu menjawab pertanyaan seputar paket Umrah, proses pendaftaran, fasilitas perjalanan, dan kebutuhan konsultasi lainnya.",
    },
];

export function FaqSearchable({
    title = "Pertanyaan yang Sering Diajukan",
    description = "Temukan jawaban atas berbagai pertanyaan seputar perjalanan Umrah bersama Mudah & Amanah Travel.",
    searchPlaceholder = "Cari pertanyaan Anda...",
    noResultsText = "Pertanyaan tidak ditemukan. Silakan gunakan kata kunci lainnya.",
    faqs = defaultFaqs,
}: FaqSearchableProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const shouldReduceMotion = useReducedMotion();

    const filteredFaqs = useMemo(() => {
        if (!searchQuery.trim()) return faqs;

        const query = searchQuery.toLowerCase();

        return faqs.filter(
            (faq) =>
                faq.question.toLowerCase().includes(query) ||
                faq.answer.toLowerCase().includes(query)
        );
    }, [faqs, searchQuery]);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const springTransition = shouldReduceMotion
        ? { duration: 0 }
        : { bounce: 0.05, duration: 0.25, type: "spring" as const };

    const contentTransition = shouldReduceMotion
        ? { duration: 0 }
        : { bounce: 0, duration: 0.25, type: "spring" as const };

    return (
        <section id="faq" className="bg-background py-20 md:py-24">
            <div className="mx-auto max-w-4xl px-6">
                {/* Heading */}
                <motion.div
                    whileInView={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.3 }}
                    className="mb-12 text-center"
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 24 }
                    }
                    transition={springTransition}
                >
                    <p className="mb-3 font-ui text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                        Butuh Bantuan?
                    </p>

                    <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
                        {title}
                    </h2>

                    <p className="mx-auto max-w-2xl font-body text-sm leading-relaxed text-muted-foreground md:text-base">
                        {description}
                    </p>
                </motion.div>

                {/* Search */}
                <motion.div
                    whileInView={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.3 }}
                    className="relative mb-8"
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 20 }
                    }
                    transition={{
                        ...springTransition,
                        delay: shouldReduceMotion ? 0 : 0.1,
                    }}
                >
                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground/60" />

                    <input
                        aria-label="Cari pertanyaan yang sering diajukan"
                        className="w-full rounded-xl border border-border bg-card py-4 pl-12 pr-4 text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setOpenIndex(null);
                        }}
                        placeholder={searchPlaceholder}
                        type="text"
                        value={searchQuery}
                    />
                </motion.div>

                {/* FAQ List */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {filteredFaqs.length === 0 ? (
                            <motion.div
                                animate={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 1, scale: 1 }
                                }
                                className="rounded-xl border border-border bg-card/50 py-12 text-center"
                                exit={{ opacity: 0 }}
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 0, scale: 0.95 }
                                }
                                key="no-results"
                                transition={springTransition}
                            >
                                <p className="text-muted-foreground">
                                    {noResultsText}
                                </p>
                            </motion.div>
                        ) : (
                            filteredFaqs.map((faq, index) => {
                                const originalIndex = faqs.indexOf(faq);
                                const isOpen = openIndex === originalIndex;

                                return (
                                    <motion.div
                                        whileInView={
                                            shouldReduceMotion
                                                ? { opacity: 1 }
                                                : { opacity: 1, scale: 1, y: 0 }
                                        }
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-gold/60"
                                        exit={
                                            shouldReduceMotion
                                                ? { opacity: 0 }
                                                : { opacity: 0, scale: 0.95, y: -10 }
                                        }
                                        initial={
                                            shouldReduceMotion
                                                ? { opacity: 1 }
                                                : { opacity: 0, scale: 0.95, y: 20 }
                                        }
                                        key={faq.question}
                                        layout={!shouldReduceMotion}
                                        transition={{
                                            ...springTransition,
                                            delay: shouldReduceMotion ? 0 : index * 0.05,
                                        }}
                                    >
                                        <button
                                            aria-expanded={isOpen}
                                            className="flex w-full cursor-pointer items-center justify-between p-5 text-left transition-colors hover:bg-muted/30"
                                            onClick={() => toggleAccordion(originalIndex)}
                                            type="button"
                                        >
                                            <h3 className="pr-4 font-ui text-sm font-semibold text-foreground md:text-base">
                                                {faq.question}
                                            </h3>

                                            <motion.div
                                                animate={{ rotate: isOpen ? 180 : 0 }}
                                                className="shrink-0"
                                                transition={springTransition}
                                            >
                                                <ChevronDown
                                                    aria-hidden="true"
                                                    className="h-5 w-5 text-gold"
                                                />
                                            </motion.div>
                                        </button>

                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.div
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    className="overflow-hidden"
                                                    exit={
                                                        shouldReduceMotion
                                                            ? {
                                                                height: 0,
                                                                opacity: 0,
                                                                transition: { duration: 0 },
                                                            }
                                                            : { height: 0, opacity: 0 }
                                                    }
                                                    initial={
                                                        shouldReduceMotion
                                                            ? { height: "auto", opacity: 1 }
                                                            : { height: 0, opacity: 0 }
                                                    }
                                                    transition={contentTransition}
                                                >
                                                    <div className="px-5 pb-5">
                                                        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                                                            {faq.answer}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

export default FaqSearchable;