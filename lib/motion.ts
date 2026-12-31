import type { Easing, Variants } from "framer-motion";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const navbarVariants: Variants = {
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: easeOutExpo as unknown as Easing[] },
  },
  hidden: {
    y: -100,
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutExpo as unknown as Easing[] },
  },
};
