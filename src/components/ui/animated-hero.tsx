"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    ArrowRight,
    Headset,
    ShieldCheck,
    Star,
} from "lucide-react";

interface AnimatedHeroProps {
    backgroundImageUrl: string | { src: string };
    title: string;
    description: string;
    eyebrow?: string;
    ctaButton: {
        text: string;
        onClick: () => void;
    };
    secondaryCta?: {
        text: string;
        onClick: () => void;
    };
    className?: string;
}

const AnimatedHero = ({
    backgroundImageUrl,
    title,
    description,
    eyebrow,
    ctaButton,
    secondaryCta,
    className = "",
}: AnimatedHeroProps) => {
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

    const imageUrl =
        typeof backgroundImageUrl === "string"
            ? backgroundImageUrl
            : backgroundImageUrl.src;

    return (
        <section
            ref={heroRef}
            className={`relative isolate flex min-h-[700px] w-full items-center overflow-hidden bg-[#294236] md:min-h-[780px] lg:min-h-[850px] ${className}`}
        >
            {/* Background Image with Scroll Parallax */}
            <motion.div
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{
                    duration: 1.6,
                    ease: "easeOut",
                }}
                className="absolute inset-0 -z-30"
                style={{
                    y: bgY,
                    backgroundImage: `url("${imageUrl}")`,
                    backgroundPosition: "center center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                }}
            />

            {/* Jewel Green Overlay */}
            <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#294236]/95 via-[#294236]/75 to-[#294236]/20" />

            {/* Bottom Overlay */}
            <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#294236]/65 via-transparent to-[#294236]/25" />

            {/* Decorative Antique Brass Glow */}
            <div className="absolute -left-32 top-1/4 -z-10 h-80 w-80 rounded-full bg-[#B4935A]/15 blur-[120px]" />

            {/* Main Content */}
            <motion.div
                style={{ y: contentY, opacity: contentOpacity }}
                className="mx-auto w-full max-w-7xl px-6 pb-32 pt-36 md:px-10 md:pb-36 lg:px-12"
            >
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 35,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                    className="max-w-4xl"
                >
                    {/* Eyebrow */}
                    {eyebrow && (
                        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#B4935A]/50 bg-[#294236]/45 px-5 py-3 backdrop-blur-md">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#B4935A]" />

                            <span className="font-ui text-xs font-semibold tracking-[0.16em] text-[#E8E3DB] md:text-sm">
                                {eyebrow}
                            </span>
                        </div>
                    )}

                    {/* Heading */}
                    <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        {title}
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-2xl font-body text-base leading-relaxed text-[#F2EFEA]/90 sm:text-lg md:text-xl">
                        {description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                        <button
                            type="button"
                            onClick={ctaButton.onClick}
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#B4935A] px-8 py-4 font-semibold text-[#294236] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#C4A66D] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E3DB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#294236]"
                        >
                            {ctaButton.text}

                            <ArrowRight
                                size={20}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </button>

                        {secondaryCta && (
                            <button
                                type="button"
                                onClick={secondaryCta.onClick}
                                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#A3AD98]/80 bg-[#A3AD98]/20 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#A3AD98]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E3DB]"
                            >
                                <Headset size={19} />
                                {secondaryCta.text}
                            </button>
                        )}
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
                        <div className="flex items-center gap-3">
                            <ShieldCheck
                                size={30}
                                className="shrink-0 text-[#B4935A]"
                            />

                            <div>
                                <p className="font-ui text-sm font-semibold text-white">
                                    Pelayanan
                                </p>
                                <p className="font-body text-sm text-[#E8E3DB]">
                                    Terpercaya
                                </p>
                            </div>
                        </div>

                        <div className="hidden h-10 w-px bg-[#A3AD98]/50 sm:block" />

                        <div className="flex items-center gap-3">
                            <Star
                                size={29}
                                className="shrink-0 fill-[#B4935A] text-[#B4935A]"
                            />

                            <div>
                                <p className="font-ui text-sm font-semibold text-white">
                                    Pendampingan
                                </p>
                                <p className="font-body text-sm text-[#E8E3DB]">
                                    Jamaah
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Bottom Curve */}
            {/* <div className="absolute bottom-0 left-0 z-10 w-full">
                <svg
                    viewBox="0 0 1440 100"
                    className="block h-auto w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M0,55 C360,110 1080,0 1440,55 L1440,100 L0,100 Z"
                        fill="#F2EFEA"
                    />
                </svg>
            </div> */}
        </section>
    );
};

export default AnimatedHero;