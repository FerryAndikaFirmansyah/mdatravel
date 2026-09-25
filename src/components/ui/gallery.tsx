"use client";

import React, {
    useState,
    useEffect,
    useCallback,
    useRef,
} from "react";

const ChevronLeftIcon = () => (
    <svg
        width="20"
        height="20"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
        />
    </svg>
);

const ChevronRightIcon = () => (
    <svg
        width="20"
        height="20"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
        />
    </svg>
);

const ArrowRightIcon = () => (
    <svg
        width="13"
        height="13"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
        />
    </svg>
);

export interface CarouselItem {
    tag?: string;
    titleLine1: string;
    titleLine2?: string;
    desc?: string;
    img: string;
    ctaText?: string;
    ctaUrl?: string;
}

export interface CoverFlowCarouselProps {
    items: CarouselItem[];
    sectionLabel?: string;
    autoplay?: boolean;
    autoplayDelay?: number;
    className?: string;
    onCtaClick?: (item: CarouselItem) => void;
}

export function CoverFlowCarousel({
    items,
    sectionLabel = "OUR JOURNEY",
    autoplay = true,
    autoplayDelay = 5000,
    className = "",
    onCtaClick,
}: CoverFlowCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const touchStartX = useRef(0);

    const total = items.length;

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % total);
    }, [total]);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    useEffect(() => {
        if (!autoplay || isHovered || total <= 1) {
            return;
        }

        const interval = setInterval(nextSlide, autoplayDelay);

        return () => clearInterval(interval);
    }, [
        autoplay,
        autoplayDelay,
        isHovered,
        nextSlide,
        total,
    ]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "ArrowLeft") {
                prevSlide();
            }

            if (event.key === "ArrowRight") {
                nextSlide();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [nextSlide, prevSlide]);

    const handleTouchStart = (
        event: React.TouchEvent
    ) => {
        touchStartX.current =
            event.touches[0].clientX;
    };

    const handleTouchEnd = (
        event: React.TouchEvent
    ) => {
        const diff =
            event.changedTouches[0].clientX -
            touchStartX.current;

        if (Math.abs(diff) > 45) {
            if (diff < 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    };

    if (!items || items.length === 0) {
        return null;
    }

    return (
        <section
            className={`relative w-full min-h-[720px] flex items-center justify-center overflow-hidden py-12 select-none ${className}`}
            style={{
                backgroundColor: "#0f241c",
                color: "#ffffff",
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {/* Background ambience */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <img
                    src={items[currentIndex]?.img}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                    style={{
                        filter:
                            "brightness(0.25) blur(30px)",
                        transform: "scale(1.15)",
                        transition:
                            "opacity 1000ms ease, filter 1000ms ease",
                    }}
                />

                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(15,36,28,0.35) 0%, rgba(15,36,28,0.96) 100%)",
                    }}
                />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center">
                {/* Section Label */}
                {sectionLabel && (
                    <div className="flex items-center gap-3 mb-8">
                        <span
                            style={{
                                width: "36px",
                                height: "1px",
                                background:
                                    "linear-gradient(90deg, transparent, #d4af63)",
                            }}
                        />

                        <h3
                            className="text-xs font-bold uppercase"
                            style={{
                                letterSpacing: "0.3em",
                                color: "#d4af63",
                            }}
                        >
                            {sectionLabel}
                        </h3>

                        <span
                            style={{
                                width: "36px",
                                height: "1px",
                                background:
                                    "linear-gradient(90deg, #d4af63, transparent)",
                            }}
                        />
                    </div>
                )}

                {/* Coverflow Stage */}
                <div
                    className="relative w-full h-[500px] flex justify-center items-center mb-8"
                    style={{
                        perspective: "1400px",
                    }}
                >
                    {items.map((item, index) => {
                        const offset =
                            (index - currentIndex + total) %
                            total;

                        let transform =
                            "translateX(0px) scale(0.4) rotateY(0deg)";

                        let opacity = 0;
                        let zIndex = 0;
                        let filter =
                            "brightness(0.4) blur(2px)";

                        let isCenter = false;

                        if (offset === 0) {
                            isCenter = true;

                            transform =
                                "translateX(0px) scale(1) rotateY(0deg)";

                            opacity = 1;
                            zIndex = 30;
                            filter = "brightness(1)";
                        } else if (offset === 1) {
                            transform =
                                "translateX(285px) scale(0.84) rotateY(-24deg)";

                            opacity = 0.65;
                            zIndex = 20;
                            filter = "brightness(0.7)";
                        } else if (offset === 2) {
                            transform =
                                "translateX(510px) scale(0.68) rotateY(-38deg)";

                            opacity = 0.35;
                            zIndex = 10;
                            filter =
                                "brightness(0.5) blur(1px)";
                        } else if (offset === total - 1) {
                            transform =
                                "translateX(-285px) scale(0.84) rotateY(24deg)";

                            opacity = 0.65;
                            zIndex = 20;
                            filter = "brightness(0.7)";
                        } else if (offset === total - 2) {
                            transform =
                                "translateX(-510px) scale(0.68) rotateY(38deg)";

                            opacity = 0.35;
                            zIndex = 10;
                            filter =
                                "brightness(0.5) blur(1px)";
                        }

                        return (
                            <div
                                key={index}
                                onClick={() =>
                                    !isCenter && goToSlide(index)
                                }
                                className="absolute overflow-hidden"
                                style={{
                                    width:
                                        "min(330px, calc(100vw - 80px))",
                                    height: "500px",
                                    borderRadius: "20px",
                                    backgroundColor: "#18382b",
                                    border:
                                        "1px solid rgba(255,255,255,0.15)",
                                    transform,
                                    opacity,
                                    zIndex,
                                    filter,
                                    transformOrigin:
                                        "center center",
                                    transition:
                                        "all 800ms cubic-bezier(0.25, 1, 0.5, 1)",
                                    boxShadow: isCenter
                                        ? "0 25px 60px rgba(0,0,0,0.7), 0 0 35px rgba(212,175,99,0.2)"
                                        : "0 15px 35px rgba(0,0,0,0.5)",
                                    cursor: isCenter
                                        ? "default"
                                        : "pointer",
                                }}
                            >
                                {/* Image */}
                                <img
                                    src={item.img}
                                    alt={item.titleLine1}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />

                                {/* Overlay */}
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background:
                                            "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.95) 100%)",
                                        pointerEvents: "none",
                                        zIndex: 10,
                                    }}
                                />

                                {/* Content */}
                                <div
                                    className="relative w-full h-full flex flex-col justify-between text-center"
                                    style={{
                                        padding:
                                            "20px 18px 22px",
                                        zIndex: 20,
                                        opacity: isCenter
                                            ? 1
                                            : 0,
                                        transform: isCenter
                                            ? "translateY(0)"
                                            : "translateY(16px)",
                                        transition:
                                            "opacity 500ms ease, transform 500ms ease",
                                        pointerEvents: isCenter
                                            ? "auto"
                                            : "none",
                                    }}
                                >
                                    {/* Tag */}
                                    <div className="text-right w-full">
                                        <span
                                            className="text-xs font-semibold"
                                            style={{
                                                color:
                                                    "rgba(255,255,255,0.9)",
                                                textShadow:
                                                    "0 2px 6px rgba(0,0,0,0.8)",
                                            }}
                                        >
                                            {item.tag}
                                        </span>
                                    </div>

                                    {/* Bottom Content */}
                                    <div className="flex flex-col items-center gap-1 mt-auto">
                                        <h2
                                            className="font-bold uppercase"
                                            style={{
                                                fontSize:
                                                    "clamp(1.35rem, 4vw, 1.65rem)",
                                                letterSpacing: "0.04em",
                                                color: "#ffffff",
                                                lineHeight: 1.1,
                                                textShadow:
                                                    "0 3px 12px rgba(0,0,0,0.95)",
                                            }}
                                        >
                                            {item.titleLine1}
                                        </h2>

                                        {item.titleLine2 && (
                                            <span
                                                className="font-semibold uppercase"
                                                style={{
                                                    fontSize: "1rem",
                                                    letterSpacing: "0.06em",
                                                    color: "#f3f0ea",
                                                    lineHeight: 1.2,
                                                    textShadow:
                                                        "0 3px 10px rgba(0,0,0,0.9)",
                                                }}
                                            >
                                                {item.titleLine2}
                                            </span>
                                        )}

                                        <div
                                            className="my-2"
                                            style={{
                                                width: "34px",
                                                height: "2px",
                                                backgroundColor:
                                                    "#d4af63",
                                                borderRadius: "2px",
                                            }}
                                        />

                                        {item.desc && (
                                            <p
                                                className="text-sm italic"
                                                style={{
                                                    color:
                                                        "rgba(255,255,255,0.9)",
                                                    maxWidth: "280px",
                                                    marginBottom: "12px",
                                                    lineHeight: 1.4,
                                                    textShadow:
                                                        "0 2px 8px rgba(0,0,0,0.9)",
                                                }}
                                            >
                                                {item.desc}
                                            </p>
                                        )}

                                        {/* CTA */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onCtaClick?.(item)
                                            }
                                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-bold uppercase transition-transform duration-200 hover:scale-105"
                                            style={{
                                                background:
                                                    "linear-gradient(135deg, #d4af63 0%, #b8924d 100%)",
                                                color: "#173025",
                                                fontSize: "0.7rem",
                                                letterSpacing:
                                                    "0.14em",
                                                boxShadow:
                                                    "0 4px 14px rgba(0,0,0,0.4)",
                                            }}
                                        >
                                            <span>
                                                {item.ctaText ||
                                                    "View Moment"}
                                            </span>

                                            <ArrowRightIcon />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-4 z-40">
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous gallery item"
                        className="flex items-center justify-center w-11 h-11 rounded-full transition-all hover:scale-105"
                        style={{
                            backgroundColor:
                                "rgba(255,255,255,0.08)",
                            border:
                                "1px solid rgba(255,255,255,0.2)",
                            color: "#ffffff",
                            backdropFilter: "blur(8px)",
                        }}
                    >
                        <ChevronLeftIcon />
                    </button>

                    {/* Pagination */}
                    <div className="flex items-center gap-2">
                        {items.map((_, index) => (
                            <button
                                type="button"
                                key={index}
                                onClick={() =>
                                    goToSlide(index)
                                }
                                aria-label={`Go to gallery item ${index + 1
                                    }`}
                                style={{
                                    height: "7px",
                                    width:
                                        index === currentIndex
                                            ? "28px"
                                            : "7px",
                                    borderRadius: "9999px",
                                    backgroundColor:
                                        index === currentIndex
                                            ? "#d4af63"
                                            : "rgba(255,255,255,0.3)",
                                    border: "none",
                                    cursor: "pointer",
                                    transition:
                                        "all 300ms ease",
                                }}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next gallery item"
                        className="flex items-center justify-center w-11 h-11 rounded-full transition-all hover:scale-105"
                        style={{
                            backgroundColor:
                                "rgba(255,255,255,0.08)",
                            border:
                                "1px solid rgba(255,255,255,0.2)",
                            color: "#ffffff",
                            backdropFilter: "blur(8px)",
                        }}
                    >
                        <ChevronRightIcon />
                    </button>
                </div>
            </div>
        </section>
    );
}

export const Component = CoverFlowCarousel;

export default CoverFlowCarousel;