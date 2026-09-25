import React from 'react';
import { cn } from '@/lib/utils'; // Assuming a `cn` utility for classnames

// Define the type for individual logo props
interface Logo {
    src: string;
    alt: string;
    gradient: {
        from: string;
        via: string;
        to: string;
    };
}

// Define the props for the main component
interface MarqueeLogoScrollerProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    description: string;
    logos: Logo[];
    speed?: 'normal' | 'slow' | 'fast';
}

/**
 * A responsive, self-contained, and infinitely scrolling marquee component.
 * It pauses on hover and uses shadcn/ui theme variables for styling.
 * This component includes its own CSS animation and does not require tailwind.config.js modifications.
 */
const MarqueeLogoScroller = React.forwardRef<HTMLDivElement, MarqueeLogoScrollerProps>(
    ({ title, description, logos, speed = 'normal', className, ...props }, ref) => {
        // Map speed prop to animation duration
        const durationMap = {
            normal: '40s',
            slow: '80s',
            fast: '5s',
        };
        const animationDuration = durationMap[speed];

        return (
            <>
                {/* The @keyframes for the marquee animation are defined directly here for robustness. */}
                <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>

                <section
                    ref={ref}
                    aria-label={title}
                    className={cn(
                        'w-full bg-background text-foreground rounded-lg',
                        className
                    )}
                    {...props}
                >
                    {/* Header Section */}
                    <div className="p-6 md:p-8 lg:p-10">
                        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-8 pb-6 md:pb-8 border-b">
                            <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter text-balance">
                                {title}
                            </h2>
                            <p className="text-muted-foreground self-start lg:justify-self-end text-balance">
                                {description}
                            </p>
                        </div>
                    </div>

                    {/* Marquee Section */}
                    <div
                        className="w-full overflow-hidden"
                        style={{
                            maskImage:
                                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                        }}
                    >
                        <div
                            className="flex w-max items-center gap-4 py-4 pr-4 hover:[animation-play-state:paused] transition-all duration-300 ease-in-out"
                            style={{
                                animation: `marquee ${animationDuration} linear infinite`,
                            }}
                        >
                            {/* Render logos twice to create a seamless loop */}
                            {[...logos, ...logos].map((logo, index) => (
                                <div
                                    key={index}
                                    className="group relative h-24 w-40 shrink-0 flex items-center justify-center rounded-lg overflow-hidden"
                                >
                                    {/* Gradient background revealed on hover */}
                                    <div
                                        style={{
                                            '--from': logo.gradient.from,
                                            '--via': logo.gradient.via,
                                            '--to': logo.gradient.to,
                                        } as React.CSSProperties}
                                        className="absolute inset-0 scale-150 opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100 bg-gradient-to-br from-[var(--from)] via-[var(--via)] to-[var(--to)]"
                                    />
                                    {/* Logo Image */}
                                    <img
                                        src={logo.src}
                                        alt={logo.alt}
                                        className="relative h-3/4 w-auto object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </>
        );
    }
);

MarqueeLogoScroller.displayName = 'MarqueeLogoScroller';

export { MarqueeLogoScroller };

const Demo = () => {
    const partners = [
        {
            src: 'https://cdn.21st.dev/assets/mirror/2b/2b87e7cd0c48dbf324666f347340afc1156fc86a466021e480ac9c288c618fd6.svg',
            alt: 'Procure',
            gradient: { from: '#668CFF', via: '#0049FF', to: '#003199' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/86/86e19afda708cead229b714d25de147ef0b920cfea807c5b2933b30d17a234db.svg',
            alt: 'Clerk',
            gradient: { from: '#FFE766', via: '#FFCE00', to: '#B38F00' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/60/60a4c31343f8356ecbaaee324bd6253deacd8a6c27c3fe33f06ecc59ed4bd164.svg',
            alt: 'Blender',
            gradient: { from: '#6690F0', via: '#255BE3', to: '#193B99' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/5b/5bcdea3417293412845b8298fe357fce3b192e8ff112d9b3fef315bc5cd127f6.svg',
            alt: 'Figma',
            gradient: { from: '#C4C2FF', via: '#9896FF', to: '#5B4DCC' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/d3/d3f7f94d90089fd318a2649807d5d57cf353affcf9d4cd2c5d373062822cf507.svg',
            alt: 'Mocha',
            gradient: { from: '#FF66A1', via: '#FF007A', to: '#B3005A' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/59/59c903cc3c11f4fc63286675a5460bbaa5c80643acf85c3dd2394b27ab00eaf5.svg',
            alt: 'Layers',
            gradient: { from: '#D9FF5A', via: '#AFFF01', to: '#7A9900' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/e3/e314a1d65f5035bdcebb84ed740ed0341cc5ba15ecf22fa2c1b10d39fbe18880.svg',
            alt: 'Google Cloud',
            gradient: { from: '#8AA7FF', via: '#5F86FF', to: '#3A5ACC' },
        },
        {
            src: 'https://cdn.21st.dev/assets/mirror/19/192d4671a23e40c7deb8fb16c48970e27f116a6ca5cc648eb6e3b366f5c8dd6d.svg',
            alt: 'Framer',
            gradient: { from: '#67F0D1', via: '#2AE5B9', to: '#1B8F72' },
        },
    ];

    return (
        <div className="bg-background min-h-[400px] w-full flex items-center justify-center p-4">
            <MarqueeLogoScroller
                title="Trusted by Businesses Worldwide"
                description="Founders, developers, and business leaders across the globe chose us for their digital asset operations."
                logos={partners}
                speed="normal"
            />
        </div>
    );
};