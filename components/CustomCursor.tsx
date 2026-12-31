"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 25, stiffness: 350, mass: 0.5 });
  const smoothY = useSpring(cursorY, { damping: 25, stiffness: 350, mass: 0.5 });

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    },
    [cursorX, cursorY]
  );

  useEffect(() => {
    if (isTouchDevice) return;
    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const interactiveSelectors =
      'a, button, input, textarea, [data-cursor], [role="button"]';
    const onOver = (e: Event) => {
      const target = (e.target as HTMLElement).closest(interactiveSelectors);
      if (target) {
        setIsHovering(true);
        setCursorLabel((target as HTMLElement).getAttribute("data-cursor") || "");
      }
    };
    const onOut = (e: Event) => {
      const target = (e.target as HTMLElement).closest(interactiveSelectors);
      if (target) {
        setIsHovering(false);
        setCursorLabel("");
      }
    };
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, [handleMouseMove, isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: smoothX, y: smoothY }}
      >
        <motion.div
          className="relative flex items-center justify-center"
          animate={{
            width: isHovering ? (cursorLabel ? 80 : 48) : 12,
            height: isHovering ? (cursorLabel ? 80 : 48) : 12,
            x: isHovering ? (cursorLabel ? -40 : -24) : -6,
            y: isHovering ? (cursorLabel ? -40 : -24) : -6,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ type: "spring", damping: 20, stiffness: 300, mass: 0.5 }}
        >
          <div
            className="absolute inset-0 rounded-full border border-white/80"
            style={{
              backgroundColor: isHovering
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.9)",
              backdropFilter: isHovering ? "blur(4px)" : "none",
            }}
          />
          <AnimatePresence>
            {cursorLabel && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative text-white text-[10px] font-bold uppercase tracking-widest"
              >
                {cursorLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <style>{`
        @media (pointer: fine) {
          * { cursor: none !important; }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
