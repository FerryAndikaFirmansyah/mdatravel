"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export default function AboutSection3() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const revealVariants = {
        visible: (i: number) => ({
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            transition: {
                delay: i * 0.15,
                duration: 0.5,
            },
        }),
        hidden: {
            filter: "blur(10px)",
            y: -20,
            opacity: 0,
        },
    };

    const scaleVariants = {
        visible: (i: number) => ({
            opacity: 1,
            filter: "blur(0px)",
            transition: {
                delay: i * 0.15,
                duration: 0.7,
            },
        }),
        hidden: {
            filter: "blur(10px)",
            opacity: 0,
        },
    };

    return (
        <section
            id="about"
            ref={sectionRef}
            className="bg-background px-4 py-16 md:py-24"
        >
            <div className="mx-auto max-w-6xl">
                {/* ========================================
            TOP VISUAL
        ======================================== */}
                <div className="relative">
                    {/* Section Label */}
                    <div className="absolute -top-4 left-0 z-10 flex items-center gap-2 md:top-2">
                        <span className="animate-pulse text-xl text-accent">✱</span>

                        <TimelineContent
                            as="span"
                            animationNum={0}
                            timelineRef={sectionRef}
                            customVariants={revealVariants}
                            className="text-xs font-semibold tracking-[0.25em] text-muted-foreground md:text-sm"
                        >
                            ABOUT US
                        </TimelineContent>
                    </div>

                    {/* Main Image */}
                    <TimelineContent
                        as="figure"
                        animationNum={1}
                        timelineRef={sectionRef}
                        customVariants={scaleVariants}
                        className="relative overflow-hidden pt-6"
                    >
                        <svg
                            className="h-auto w-full"
                            viewBox="0 0 100 40"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <clipPath
                                    id="about-travel-clip"
                                    clipPathUnits="objectBoundingBox"
                                >
                                    <path
                                        d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z"
                                        fill="#D9D9D9"
                                    />
                                </clipPath>
                            </defs>

                            <image
                                clipPath="url(#about-travel-clip)"
                                preserveAspectRatio="xMidYMid slice"
                                width="100%"
                                height="100%"
                                href="src/assets/gallery-6.jpg"
                            />
                        </svg>
                    </TimelineContent>

                    {/* ========================================
              STATS
          ======================================== */}
                    <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm">
                        <TimelineContent
                            as="div"
                            animationNum={2}
                            timelineRef={sectionRef}
                            customVariants={revealVariants}
                            className="flex flex-wrap items-center gap-4"
                        >
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-accent">5+</span>
                                <span className="text-muted-foreground">
                                    Years of Service
                                </span>
                            </div>

                            <span className="hidden text-border sm:block">|</span>

                            <div className="flex items-center gap-2">
                                <span className="font-bold text-accent">1,000+</span>
                                <span className="text-muted-foreground">
                                    Pilgrims Served
                                </span>
                            </div>
                        </TimelineContent>

                        {/* Right Stats */}
                        <div className="flex flex-wrap items-center gap-4 lg:flex-col lg:items-end lg:gap-0">
                            <TimelineContent
                                as="div"
                                animationNum={3}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="flex items-center gap-2"
                            >
                                <span className="text-2xl font-semibold text-accent sm:text-3xl">
                                    50+
                                </span>

                                <span className="text-xs uppercase tracking-wider text-muted-foreground sm:text-sm">
                                    Departures
                                </span>
                            </TimelineContent>

                            <TimelineContent
                                as="div"
                                animationNum={4}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="flex items-center gap-2"
                            >
                                <span className="font-bold text-accent">4.9/5</span>

                                <span className="text-xs text-muted-foreground sm:text-sm">
                                    Customer Satisfaction
                                </span>
                            </TimelineContent>
                        </div>
                    </div>
                </div>

                {/* ========================================
            MAIN CONTENT
        ======================================== */}
                <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
                    {/* Left Content */}
                    <div className="md:col-span-2">
                        <h1 className="mb-8 text-3xl font-semibold leading-[110%] text-foreground sm:text-4xl md:text-5xl">
                            <VerticalCutReveal
                                splitBy="words"
                                staggerDuration={0.08}
                                staggerFrom="first"
                                reverse={true}
                                transition={{
                                    type: "spring",
                                    stiffness: 250,
                                    damping: 30,
                                    delay: 0.5,
                                }}
                            >
                                A Meaningful Journey, Guided With Care.
                            </VerticalCutReveal>
                        </h1>

                        <TimelineContent
                            as="div"
                            animationNum={5}
                            timelineRef={sectionRef}
                            customVariants={revealVariants}
                            className="grid gap-8 text-muted-foreground md:grid-cols-2"
                        >
                            <TimelineContent
                                as="div"
                                animationNum={6}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="text-sm leading-relaxed sm:text-base"
                            >
                                <p>
                                    Mudah & Amanah Travel is an Umrah and Hajj travel company
                                    dedicated to helping Indonesian pilgrims experience a
                                    comfortable, meaningful, and well-organized journey to the
                                    Holy Land.
                                </p>
                            </TimelineContent>

                            <TimelineContent
                                as="div"
                                animationNum={7}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="text-sm leading-relaxed sm:text-base"
                            >
                                <p>
                                    From preparation and departure to your time in Makkah and
                                    Madinah, our team is committed to providing reliable
                                    assistance, thoughtful service, and guidance throughout your
                                    journey.
                                </p>
                            </TimelineContent>
                        </TimelineContent>
                    </div>

                    {/* Right Content */}
                    <div className="md:col-span-1">
                        <div className="text-left md:text-right">
                            <TimelineContent
                                as="div"
                                animationNum={8}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="mb-2 text-2xl font-bold text-primary"
                            >
                                MUDAH & AMANAH
                            </TimelineContent>

                            <TimelineContent
                                as="div"
                                animationNum={9}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="mb-8 text-sm text-muted-foreground"
                            >
                                Trusted Umrah & Hajj Travel Partner
                            </TimelineContent>

                            <TimelineContent
                                as="div"
                                animationNum={10}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                className="mb-6"
                            >
                                <p className="font-medium text-foreground">
                                    Ready to begin your journey to the Holy Land?
                                </p>
                            </TimelineContent>

                            <TimelineContent
                                as="a"
                                animationNum={11}
                                timelineRef={sectionRef}
                                customVariants={revealVariants}
                                href="#packages"
                                className="ml-0 flex w-fit items-center gap-2 rounded-lg border border-primary bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:gap-4 hover:bg-primary/90 md:ml-auto"
                            >
                                EXPLORE OUR PACKAGES
                                <ArrowRight className="h-4 w-4" />
                            </TimelineContent>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}