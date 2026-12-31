"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, RESUME_LINK } from "@/lib/constants";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { navbarVariants, staggerItem } from "@/lib/motion";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollDirection, scrollY } = useScrollDirection();
  const isScrolled = scrollY > 20;

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-bg/85 backdrop-blur-xl border-b border-borderClr/80 py-3"
          : "bg-transparent py-5"
      }`}
      variants={navbarVariants}
      initial="visible"
      animate={
        scrollY > 200 && scrollDirection === "down" && !isOpen
          ? "hidden"
          : "visible"
      }
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center">
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2.5 text-lg font-heading font-black tracking-tight text-primary hover:text-accent transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            GM.dev
          </motion.a>

          <motion.div
            className="hidden md:flex items-center gap-8"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-sm font-medium text-secondary hover:text-primary transition-colors duration-200 group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href={RESUME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-sm font-medium text-secondary hover:text-primary transition-colors duration-200 group"
            >
              Resume
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#contact"
              className="relative overflow-hidden border border-primary bg-primary text-whiteSec hover:bg-accent hover:border-accent px-5 py-2 rounded-xs text-sm font-medium transition-colors duration-250"
            >
              Hire me
            </a>
          </motion.div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-2 -mr-2 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden absolute w-full bg-bg/98 backdrop-blur-xl border-b border-borderClr"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="px-5 pt-2 pb-6 space-y-1 border-t border-borderClr/40"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05, delayChildren: 0.08 },
                },
              }}
            >
              {NAV_ITEMS.map((item) => (
                <motion.a
                  key={item.label}
                  variants={staggerItem}
                  href={item.href}
                  className="block py-3 text-base font-medium text-secondary hover:text-accent border-b border-borderClr/40"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                variants={staggerItem}
                href={RESUME_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-3 text-base font-medium text-secondary hover:text-accent border-b border-borderClr/40"
                onClick={() => setIsOpen(false)}
              >
                Resume
              </motion.a>
              <motion.div variants={staggerItem} className="pt-4">
                <a
                  href="#contact"
                  className="block text-center bg-primary text-whiteSec hover:bg-accent py-3 rounded-xs text-sm font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Hire me
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
