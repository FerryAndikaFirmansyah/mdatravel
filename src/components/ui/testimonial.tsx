import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const SQRT_5000 = Math.sqrt(5000);

export interface Testimonial {
    id: number;
    name: string;
    location: string;
    text: string;
    rating: number;
}

const testimonials: Testimonial[] = [
    {
        id: 0,
        name: "Bapak Ahmad Syahrul",
        location: "Jakarta",
        text: "Alhamdulillah, perjalanan Umrah bersama Mudah dan Amanah Travel sangat berkesan. Pelayanannya luar biasa, hotelnya dekat sekali dengan Masjidil Haram. Insya Allah akan berangkat lagi bersama keluarga.",
        rating: 5,
    },
    {
        id: 1,
        name: "Ibu Siti Nurhaliza",
        location: "Bandung",
        text: "Saya sangat puas dengan pelayanan Mudah dan Amanah. Ustadz pembimbingnya sangat sabar dan ilmunya luas. Manasiknya juga sangat membantu. Jazakallahu khairan!",
        rating: 5,
    },
    {
        id: 2,
        name: "Bapak Hendra Wijaya",
        location: "Surabaya",
        text: "Sudah 3 kali Umrah bersama Mudah dan Amanah Travel. Konsistensi pelayanan mereka tidak pernah mengecewakan. Recommended untuk siapa saja yang ingin ibadah dengan tenang.",
        rating: 5,
    },
    {
        id: 3,
        name: "Ibu Fatimah Az-Zahra",
        location: "Yogyakarta",
        text: "Pengalaman pertama Umrah dan semuanya berjalan sangat lancar. Dari handling bandara sampai pulang, semuanya diurus dengan baik. MasyaAllah!",
        rating: 5,
    },
];

interface TestimonialCardProps {
    position: number;
    testimonial: Testimonial;
    handleMove: (steps: number) => void;
    cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
    position,
    testimonial,
    handleMove,
    cardSize,
}) => {
    const isCenter = position === 0;

    return (
        <div
            onClick={() => handleMove(position)}
            className={cn(
                "absolute left-1/2 top-1/2 cursor-pointer border-2 p-7 sm:p-8 transition-all duration-500 ease-in-out",
                isCenter
                    ? "z-10 border-gold bg-green-dark text-primary-foreground"
                    : "z-0 border-border bg-card text-card-foreground hover:border-gold/50",
            )}
            style={{
                width: cardSize,
                height: cardSize,

                clipPath:
                    "polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)",

                transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -45 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,

                boxShadow: isCenter
                    ? "0px 8px 0px 4px rgba(212, 175, 55, 0.25)"
                    : "0px 0px 0px 0px transparent",
            }}
        >
            {/* Decorative diagonal line */}
            <span
                className="absolute block origin-top-right rotate-45 bg-border"
                style={{
                    right: -2,
                    top: 48,
                    width: SQRT_5000,
                    height: 2,
                }}
            />

            {/* Quote Icon */}
            <Quote
                className={cn(
                    "mb-3 h-8 w-8",
                    isCenter ? "text-gold" : "text-gold/60",
                )}
            />

            {/* Rating */}
            <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star
                        key={index}
                        className="h-4 w-4 fill-gold text-gold"
                    />
                ))}
            </div>

            {/* Testimonial */}
            <h3
                className={cn(
                    "text-sm font-medium leading-relaxed sm:text-lg",
                    isCenter
                        ? "text-primary-foreground"
                        : "text-foreground",
                )}
            >
                &ldquo;{testimonial.text}&rdquo;
            </h3>

            {/* User */}
            <div className="absolute bottom-7 left-7 right-7 sm:bottom-8 sm:left-8 sm:right-8">
                <p
                    className={cn(
                        "font-display text-base font-bold sm:text-lg",
                        isCenter
                            ? "text-primary-foreground"
                            : "text-foreground",
                    )}
                >
                    {testimonial.name}
                </p>

                <p
                    className={cn(
                        "mt-1 text-sm",
                        isCenter
                            ? "text-primary-foreground/65"
                            : "text-muted-foreground",
                    )}
                >
                    {testimonial.location}
                </p>
            </div>
        </div>
    );
};

export const StaggerTestimonials: React.FC = () => {
    const [cardSize, setCardSize] = useState(365);
    const [testimonialsList, setTestimonialsList] =
        useState<Testimonial[]>(testimonials);

    const handleMove = (steps: number) => {
        const newList = [...testimonialsList];

        if (steps > 0) {
            for (let i = steps; i > 0; i--) {
                const item = newList.shift();

                if (!item) return;

                newList.push(item);
            }
        } else {
            for (let i = steps; i < 0; i++) {
                const item = newList.pop();

                if (!item) return;

                newList.unshift(item);
            }
        }

        setTestimonialsList(newList);
    };

    useEffect(() => {
        const updateSize = () => {
            const isDesktop = window.matchMedia(
                "(min-width: 640px)",
            ).matches;

            setCardSize(isDesktop ? 365 : 290);
        };

        updateSize();

        window.addEventListener("resize", updateSize);

        return () => {
            window.removeEventListener("resize", updateSize);
        };
    }, []);

    return (
        <div
            className="relative w-full overflow-hidden"
            style={{ height: 560 }}
        >
            {testimonialsList.map((testimonial, index) => {
                const position =
                    testimonialsList.length % 2
                        ? index -
                        (testimonialsList.length + 1) / 2
                        : index - testimonialsList.length / 2;

                return (
                    <TestimonialCard
                        key={testimonial.id}
                        testimonial={testimonial}
                        handleMove={handleMove}
                        position={position}
                        cardSize={cardSize}
                    />
                );
            })}

            {/* Navigation */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3">
                <button
                    type="button"
                    onClick={() => handleMove(-1)}
                    className={cn(
                        "flex h-12 w-12 items-center justify-center",
                        "border-2 border-border bg-background",
                        "transition-all duration-200",
                        "hover:border-gold hover:bg-gold hover:text-green-dark",
                        "focus-visible:outline-none focus-visible:ring-2",
                        "focus-visible:ring-gold focus-visible:ring-offset-2",
                    )}
                    aria-label="Testimoni sebelumnya"
                >
                    <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                    type="button"
                    onClick={() => handleMove(1)}
                    className={cn(
                        "flex h-12 w-12 items-center justify-center",
                        "border-2 border-border bg-background",
                        "transition-all duration-200",
                        "hover:border-gold hover:bg-gold hover:text-green-dark",
                        "focus-visible:outline-none focus-visible:ring-2",
                        "focus-visible:ring-gold focus-visible:ring-offset-2",
                    )}
                    aria-label="Testimoni berikutnya"
                >
                    <ChevronRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};