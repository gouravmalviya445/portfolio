"use client";

import { useRef } from "react";
import { Easing, motion, useInView } from "framer-motion";
import { GraduationCap, Calendar, BookOpen } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";

const Education: React.FC = () => {
  const coursework = [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
      className="py-24 md:py-32 border-t border-borderClr bg-whiteSec/50"
      ref={sectionRef}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeOutExpo as unknown as Easing[] }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary tracking-tight leading-[1.08]">
              About and academic foundation
            </h2>
            <p className="text-secondary mt-5 text-base leading-relaxed max-w-md">
              I focus on backend architecture, distributed workflows, and clean
              product interfaces — combining core computer science fundamentals
              with practical engineering in Go, Node.js, and Python.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-borderClr pt-6 max-w-md">
              <div>
                <div className="text-2xl font-heading font-bold text-primary">Go</div>
                <div className="text-xs text-muted mt-0.5">Microservices</div>
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-primary">Node</div>
                <div className="text-xs text-muted mt-0.5">APIs &amp; queues</div>
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-primary">AI</div>
                <div className="text-xs text-muted mt-0.5">RAG &amp; agents</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.75,
              delay: 0.12,
              ease: easeOutExpo as unknown as Easing[],
            }}
          >
            <div className="bg-whiteSec border border-borderClr rounded-xs p-7 md:p-10 relative">
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                <div className="w-11 h-11 rounded-xs border border-borderClr bg-bg flex items-center justify-center text-accent flex-shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-primary">
                      Bachelor of Computer Application (BCA)
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-secondary">
                      <Calendar size={13} className="text-accent" />
                      Aug 2023 – June 2026
                    </span>
                  </div>
                  <p className="text-accent font-medium text-sm mt-1">
                    Modi Institute of Management &amp; Technology
                  </p>
                  <p className="text-sm text-secondary mt-4 leading-relaxed">
                    Expected graduation in June 2026, with coursework centered on
                    systems design, relational databases, and algorithms.
                  </p>

                  <div className="mt-6 pt-6 border-t border-borderClr/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-3">
                      <BookOpen size={14} className="text-accent" />
                      Core coursework
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1.5 bg-bg border border-borderClr text-secondary text-xs rounded-xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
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

export default Education;
