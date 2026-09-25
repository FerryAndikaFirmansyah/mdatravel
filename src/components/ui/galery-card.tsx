"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface TravelCardProps extends React.HTMLAttributes<HTMLDivElement> {
    imageUrl: string;
    imageAlt: string;
    logo?: React.ReactNode;
    title: string;
    location: string;
    overview: string;
    price: number;
    pricePeriod: string;
    onBookNow: () => void;
}

const TravelCard = React.forwardRef<HTMLDivElement, TravelCardProps>(
    (
        {
            className,
            imageUrl,
            imageAlt,
            logo,
            title,
            location,
            overview,
            price,
            pricePeriod,
            onBookNow,
            ...props
        },
        ref
    ) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "group relative h-[420px] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg",
                    "transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl",
                    className
                )}
                {...props}
            >
                {/* Background Image */}
                <img
                    src={imageUrl}
                    alt={imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

                {/* Content */}
                <div className="relative flex h-full flex-col justify-between p-6 text-white">
                    {/* Logo */}
                    <div className="flex h-32 items-start">
                        {logo && (
                            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/40 bg-black/20 backdrop-blur-sm">
                                {logo}
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="space-y-4 transition-transform duration-500 ease-in-out group-hover:-translate-y-16">
                        <div>
                            <h3 className="text-3xl font-bold">
                                {title}
                            </h3>

                            <p className="mt-1 text-sm text-white/80">
                                {location}
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold text-white/90">
                                OVERVIEW
                            </h4>

                            <p className="mt-1 text-sm leading-relaxed text-white/70">
                                {overview}
                            </p>
                        </div>
                    </div>

                    {/* Action */}
                    <div className="absolute -bottom-20 left-0 w-full p-6 opacity-0 transition-all duration-500 ease-in-out group-hover:bottom-0 group-hover:opacity-100">
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <span className="text-2xl font-bold text-gold">
                                    Rp {price} jt
                                </span>

                                <span className="block text-sm text-white/70">
                                    {pricePeriod}
                                </span>
                            </div>

                            <Button
                                onClick={onBookNow}
                                size="lg"
                                className="bg-gold text-green-dark hover:bg-gold/90"
                            >
                                Lihat Paket
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
);

TravelCard.displayName = "TravelCard";

export { TravelCard };