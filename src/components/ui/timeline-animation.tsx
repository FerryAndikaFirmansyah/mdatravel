import * as React from "react";
import { motion, type Variants } from "framer-motion";

interface TimelineContentProps
    extends React.HTMLAttributes<HTMLElement> {
    as?: React.ElementType;
    animationNum?: number;
    timelineRef?: React.RefObject<HTMLElement | null>;
    customVariants?: Variants;
    children?: React.ReactNode;
}

export function TimelineContent({
    as = "div",
    animationNum = 0,
    timelineRef,
    customVariants,
    children,
    className,
    ...props
}: TimelineContentProps) {
    const MotionComponent = motion.create(as);

    return (
        <MotionComponent
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.15,
            }}
            variants={customVariants}
            custom={animationNum}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}