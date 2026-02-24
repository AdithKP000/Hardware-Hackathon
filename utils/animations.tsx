import { Variants } from "framer-motion";

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
    }),
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        transition: { duration: 0.6, ease: "easeOut", delay },
    }),
};

export const slideLeft: Variants = {
    hidden: { opacity: 0, x: -80 },
    visible: (delay: number = 0.2) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay },
    }),
};

export const slideRight: Variants = {
    hidden: { opacity: 0, x: 80 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
    }),
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
    })

}
