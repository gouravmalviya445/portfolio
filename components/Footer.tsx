"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import { BsGithub, BsLinkedin } from "react-icons/bs";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.2 });

  const socialLinks = [
    { href: "https://github.com/gouravmalviya445", icon: BsGithub, label: "GitHub" },
    {
      href: "https://linkedin.com/in/gouravmalviya",
      icon: BsLinkedin,
      label: "LinkedIn",
    },
    { href: "mailto:developergourav99@gmail.com", icon: Mail, label: "Email" },
  ];

  return (
    <footer
      className="bg-bg py-14 md:py-16 border-t border-borderClr relative z-10"
      ref={footerRef}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-borderClr/80"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xl font-heading font-black text-primary hover:text-accent transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              GM.dev
            </a>
            <p className="text-secondary text-sm max-w-sm mt-2 leading-relaxed">
              Building scalable backend systems and crisp interfaces with Go,
              Node.js, Python, and React.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  social.href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="p-2.5 rounded-xs border border-borderClr bg-whiteSec text-secondary hover:text-accent hover:border-accent transition-colors"
                aria-label={social.label}
              >
                <social.icon size={17} />
              </a>
            ))}
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xs border border-borderClr bg-whiteSec text-accent hover:bg-accent hover:text-whiteSec hover:border-accent transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </motion.div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-secondary text-xs">
          <p>© {new Date().getFullYear()} Gourav Malviya. All rights reserved.</p>
          <p>Designed &amp; built in India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
