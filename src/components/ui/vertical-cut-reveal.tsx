import * as React from "react";
import { motion, type Transition } from "framer-motion";

interface VerticalCutRevealProps {
    children: string;
    splitBy?: "words" | "characters" | "lines";
    staggerDuration?: number;
    staggerFrom?: "first" | "last" | "center";
    reverse?: boolean;
    transition?: Transition;
    className?: string;
}

export function VerticalCutReveal({
    children,
    splitBy = "words",
    staggerDuration = 0.08,
    staggerFrom = "first",
    reverse = false,
    transition = {
        type: "spring",
        stiffness: 250,
        damping: 30,
    },
    className,
}: VerticalCutRevealProps) {
    let items: string[] = [];

    if (splitBy === "characters") {
        items = children.split("");
    } else if (splitBy === "lines") {
        items = children.split("\n");
    } else {
        items = children.split(" ");
    }

    const getDelay = (index: number) => {
        if (staggerFrom === "last") {
            return (items.length - 1 - index) * staggerDuration;
        }

        if (staggerFrom === "center") {
            const center = (items.length - 1) / 2;
            return Math.abs(index - center) * staggerDuration;
        }

        return index * staggerDuration;
    };

    return (
        <span
            className={`inline-block overflow-hidden ${className ?? ""}`}
            aria-label={children}
        >
            {items.map((item, index) => (
                <span
                    key={`${item}-${index}`}
                    className="inline-block overflow-hidden align-bottom"
                >
                    <motion.span
                        initial={{
                            y: reverse ? "-100%" : "100%",
                            opacity: 0,
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.5,
                        }}
                        transition={{
                            ...transition,
                            delay: getDelay(index),
                        }}
                        className="inline-block"
                    >
                        {item}
                        {splitBy === "words" && index < items.length - 1 && "\u00A0"}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

export default VerticalCutReveal;