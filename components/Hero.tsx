"use client";

import { useState, useRef } from "react";
import { Easing, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Terminal, Code2 } from "lucide-react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { SiLeetcode } from "react-icons/si";
import { TfiEmail } from "react-icons/tfi";
import { easeOutExpo } from "@/lib/motion";

const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"terminal" | "handler">("terminal");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Quiet architectural guide lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-0 w-full h-px bg-borderClr/45" />
        <div className="absolute bottom-[14%] left-0 w-full h-px bg-borderClr/35" />
        <div className="hidden lg:block absolute top-0 left-[52%] w-px h-full bg-borderClr/30" />
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* ── LEFT: Editorial Identity ── */}
          <motion.div
            className="lg:col-span-6"
            style={{ y: copyY }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.08,
                ease: easeOutExpo as unknown as Easing[],
              }}
              className="inline-flex items-center gap-2.5 text-sm text-secondary mb-6"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>Available for backend &amp; full-stack roles</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] font-heading font-bold tracking-[-0.04em] leading-[0.95] text-primary mb-7">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.14,
                    ease: easeOutExpo as unknown as Easing[],
                  }}
                >
                  Gourav
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-accent"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.24,
                    ease: easeOutExpo as unknown as Easing[],
                  }}
                >
                  Malviya
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="text-base sm:text-lg text-secondary max-w-[46ch] leading-relaxed mb-9"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.38,
                ease: easeOutExpo as unknown as Easing[],
              }}
            >
              Backend-focused full-stack engineer building reliable APIs,
              microservices, and AI workflows with Go, Node.js, Python, and
              Next.js.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-3.5 mb-10"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.48,
                ease: easeOutExpo as unknown as Easing[],
              }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-accent hover:bg-accentHover text-whiteSec px-7 py-3.5 rounded-xs text-sm font-medium transition-colors"
                data-cursor="View"
              >
                <span>View projects</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-whiteSec text-primary px-7 py-3.5 border border-borderClr rounded-xs text-sm font-medium hover:border-accent hover:text-accent transition-colors"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.div
              className="flex items-center justify-between gap-6 pt-6 border-t border-borderClr/80 max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center gap-5 text-secondary">
                {[
                  {
                    href: "https://github.com/gouravmalviya445",
                    icon: BsGithub,
                    label: "GitHub",
                  },
                  {
                    href: "https://linkedin.com/in/gouravmalviya",
                    icon: BsLinkedin,
                    label: "LinkedIn",
                  },
                  {
                    href: "https://leetcode.com/u/gouravmalviya445",
                    icon: SiLeetcode,
                    label: "LeetCode",
                  },
                  {
                    href: "mailto:developergourav99@gmail.com",
                    icon: TfiEmail,
                    label: "Email",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith("mailto") ? undefined : "_blank"
                    }
                    rel={
                      social.href.startsWith("mailto")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.label}
                    className="hover:text-accent transition-colors"
                  >
                    <social.icon size={19} />
                  </a>
                ))}
              </div>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-primary transition-colors"
              >
                Scroll
                <ArrowDown size={13} />
              </a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Interactive System Snapshot Card (Image-free) ── */}
          <motion.div
            className="lg:col-span-6 flex justify-center lg:justify-end"
            style={{ y: cardY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.25,
              ease: easeOutExpo as unknown as Easing[],
            }}
          >
            <div className="relative w-full max-w-[540px]">
              {/* Subtle warm copper radial ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 rounded-full blur-3xl opacity-45"
                style={{
                  background:
                    "radial-gradient(circle, rgba(183,110,77,0.18) 0%, rgba(248,247,244,0) 70%)",
                }}
              />

              {/* Single unified card: Dark Code/Terminal + Flush Editorial Metadata */}
              <div className="relative z-10 border border-borderClr bg-whiteSec rounded-xs overflow-hidden shadow-[0_20px_50px_-24px_rgba(17,17,17,0.16)]">
                {/* Dark interactive console */}
                <div className="bg-[#141414] text-white/85">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#0f0f0f]">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab("terminal")}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs text-[11px] font-mono transition-colors cursor-pointer ${
                          activeTab === "terminal"
                            ? "bg-white/10 text-white"
                            : "text-white/45 hover:text-white/75"
                        }`}
                      >
                        <Terminal size={12} className="text-accent" />
                        runtime
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("handler")}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs text-[11px] font-mono transition-colors cursor-pointer ${
                          activeTab === "handler"
                            ? "bg-white/10 text-white"
                            : "text-white/45 hover:text-white/75"
                        }`}
                      >
                        <Code2 size={12} className="text-accent" />
                        main.go
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/40">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>online</span>
                    </div>
                  </div>

                  {activeTab === "terminal" ? (
                    <div className="p-5 sm:p-6 font-mono text-[12.5px] sm:text-[13px] leading-[1.9] min-h-[218px]">
                      <div>
                        <span className="text-accent">$</span> go run main.go --port=8080
                      </div>
                      <div className="text-white/60">
                        <span className="text-emerald-400">✓</span> auth service &amp; jwt rbac ready
                      </div>
                      <div className="text-white/60">
                        <span className="text-emerald-400">✓</span> postgres (pgvector) pool: 25
                      </div>
                      <div className="text-white/60">
                        <span className="text-emerald-400">✓</span> redis queue &amp; cache connected
                      </div>
                      <div className="text-white/60">
                        <span className="text-emerald-400">✓</span> webhooks &amp; rate limiter active
                      </div>
                      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-white/95">
                          <span className="text-accent">→</span> listening on :8080
                        </span>
                        <span className="text-white/35">go 1.24 · node 24</span>
                      </div>
                    </div>
                  ) : (
                    <pre className="p-5 sm:p-6 font-mono text-[12px] sm:text-[12.5px] leading-[1.75] min-h-[218px] overflow-x-auto text-white/80">
                      <code>
                        <span className="text-accent">func</span>{" "}
                        <span className="text-white">main</span>() {"{\n"}
                        {"  "}app := fiber.New(){"\n"}
                        {"  "}db := postgres.Connect(pgvector){"\n"}
                        {"  "}cache := redis.NewClient(){"\n\n"}
                        {"  "}app.Post(<span className="text-emerald-300">&quot;/webhooks/pay&quot;</span>, verify){"\n"}
                        {"  "}app.Get(<span className="text-emerald-300">&quot;/health&quot;</span>, ok){"\n\n"}
                        {"  "}log.Fatal(app.Listen(<span className="text-emerald-300">&quot;:8080&quot;</span>)){"\n"}
                        {"}"}
                      </code>
                    </pre>
                  )}
                </div>

                {/* Flush hairline metadata strip */}
                <div className="grid grid-cols-3 divide-x divide-borderClr bg-whiteSec">
                  <div className="px-4 py-3.5 text-center">
                    <div className="text-xs font-semibold text-primary">Go · Node</div>
                    <div className="text-[11px] text-muted mt-0.5">Core stack</div>
                  </div>
                  <div className="px-4 py-3.5 text-center">
                    <div className="text-xs font-semibold text-primary">Postgres · Redis</div>
                    <div className="text-[11px] text-muted mt-0.5">Data &amp; queues</div>
                  </div>
                  <div className="px-4 py-3.5 text-center">
                    <div className="text-xs font-semibold text-primary">India</div>
                    <div className="text-[11px] text-muted mt-0.5">Remote open</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
