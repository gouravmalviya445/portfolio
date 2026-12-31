"use client";

import { useRef } from "react";
import { Easing, motion, useInView } from "framer-motion";
import { SKILL_GROUPS, ICON_MAP } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-whiteSec border-t border-borderClr"
      ref={sectionRef}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo as unknown as Easing[] }}
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary tracking-tight leading-[1.08]">
              Technical stack
            </h2>
            <p className="text-secondary max-w-xl mt-4 text-base leading-relaxed">
              Languages, backend architecture patterns, data stores, and tooling
              I reach for to ship reliable software.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-borderClr"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.75,
            delay: 0.12,
            ease: easeOutExpo as unknown as Easing[],
          }}
        >
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <div
                key={group.category}
                className="p-7 md:p-8 border-r border-b border-borderClr bg-bg/40 hover:bg-bg transition-colors duration-250 group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xs border border-borderClr bg-whiteSec flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-whiteSec group-hover:border-accent transition-colors duration-250">
                    <Icon size={17} />
                  </div>
                  <h3 className="text-base font-heading font-bold text-primary">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-whiteSec border border-borderClr text-secondary text-xs rounded-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
