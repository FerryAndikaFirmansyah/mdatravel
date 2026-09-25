"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

interface FeatureCardProps {
    title: string;
    description: string;
    price: string;
    items: string[];
    buttonText: string;
    glowColor?: string;
    popular?: boolean;
}

export function FeatureCard({
    title,
    description,
    price,
    items,
    buttonText,
    glowColor = "emerald",
    popular = false,
}: FeatureCardProps) {
    const glowColorMap: Record<
        string,
        {
            glow: string;
            button: string;
            check: string;
        }
    > = {
        violet: {
            glow: "bg-violet-600/40",
            button: "from-violet-600 to-fuchsia-400",
            check: "bg-violet-600",
        },
        pink: {
            glow: "bg-pink-500/40",
            button: "from-pink-500 to-rose-400",
            check: "bg-pink-500",
        },
        emerald: {
            glow: "bg-emerald-500/40",
            button: "from-emerald-500 to-black-400",
            check: "bg-emerald-500",
        },
        blue: {
            glow: "bg-blue-500/40",
            button: "from-blue-500 to-cyan-400",
            check: "bg-blue-500",
        },
        fuchsia: {
            glow: "bg-fuchsia-500/40",
            button: "from-fuchsia-500 to-pink-400",
            check: "bg-fuchsia-500",
        },
        gold: {
            glow: "bg-[#D4AF37]/30",
            button: "from-[#D4AF37] to-[#F5D76E]",
            check: "bg-[#D4AF37]",
        },
    };

    const selected =
        glowColorMap[glowColor] || glowColorMap.emerald;

    return (
        <motion.div
            whileHover={{ scale: 1.03, y: -8 }}
            whileTap={{ scale: 0.98 }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
            }}
            className="relative h-full"
        >
            {/* Glow Effect */}
            <motion.div
                className={`absolute -inset-6 rounded-3xl blur-3xl -z-20 ${selected.glow}`}
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.35, 0.65, 0.35],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut",
                }}
            />

            {/* Popular Badge */}
            {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-1.5 text-sm font-bold text-black shadow-lg">
                        <Star className="h-4 w-4 fill-current" />
                        Terpopuler
                    </div>
                </div>
            )}

            <Card
                className={`
            relative w-full h-full rounded-2xl p-6 md:p-7
            flex flex-col gap-6
            bg-green-50
            text-emerald-950
            overflow-hidden
            border
          ${popular
                        ? "border-amber-400 shadow-[0_10px_40px_rgba(16,185,129,0.18)]"
                        : "border-emerald-100 shadow-lg"
                    }
        `}
            >
                {/* Animated Border */}
                <motion.div
                    className="absolute inset-0 rounded-2xl -z-10 opacity-70"
                    animate={{
                        rotate: [0, 360],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 12,
                        ease: "linear",
                    }}
                    style={{
                        backgroundImage:
                            "radial-gradient(at 88% 40%, #13111C 0px, transparent 85%), radial-gradient(at 49% 30%, #13111C 0px, transparent 85%), radial-gradient(at 14% 26%, #13111C 0px, transparent 85%), radial-gradient(at 0% 64%, #7C3AED 0px, transparent 85%), radial-gradient(at 41% 94%, #D8B4FE 0px, transparent 85%), radial-gradient(at 100% 99%, #F472B6 0px, transparent 85%)",
                    }}
                />

                {/* Package Name */}
                <div>
                    <h3 className="text-xl md:text-2xl font-bold text-emerald-950">
                        {title}
                    </h3>

                    <p className="mt-2 text-sm text-emerald-700/70">
                        {description}
                    </p>
                </div>

                <hr className="border-emerald-200" />

                {/* Price */}
                <div>
                    <div className="flex items-end gap-1">
                        <span className="text-sm text-emerald-700">
                            Rp
                        </span>

                        <span className="text-3xl md:text-4xl font-bold text-emerald-950">
                            {price}
                        </span>
                    </div>

                    <span className="text-sm text-emerald-700/60">
                        /pax
                    </span>
                </div>

                {/* Feature List */}
                <CardContent className="p-0 flex flex-col gap-4 flex-1">
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex items-start gap-3"
                            initial={{
                                opacity: 0,
                                x: -10,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            viewport={{
                                once: true,
                            }}
                            transition={{
                                delay: index * 0.08,
                            }}
                        >
                            <span
                                className={`
                  flex items-center justify-center
                  w-5 h-5
                  mt-0.5
                  rounded-md
                  flex-shrink-0
                  ${selected.check}
                `}
                            >
                                <Check className="w-3 h-3 text-black" />
                            </span>

                            <span className="text-sm leading-relaxed text-black-200">
                                {item}
                            </span>
                        </motion.div>
                    ))}
                </CardContent>

                {/* Button */}
                <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="mt-auto"
                >
                    <Button
                        asChild
                        className={`
                w-full
                rounded-lg
                py-6
                text-sm
                font-semibold
                text-white
                bg-gradient-to-r
                ${selected.button}
                shadow-inner
                cursor-pointer
                transition-all
                hover:opacity-90
            `}
                    >
                        <a href="#contact">
                            {buttonText}
                        </a>
                    </Button>
                </motion.div>
            </Card>
        </motion.div>
    );
}