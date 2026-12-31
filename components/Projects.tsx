"use client";

import { useRef, useState, useEffect } from "react";
import { Easing, motion, useInView } from "framer-motion";
import { ExternalLink, Code, ChevronRight } from "lucide-react";
import { SEED_PROJECTS } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";
import type { Project } from "@/types";

const ProjectCard: React.FC<{
  project: Project;
  idx: number;
  total: number;
}> = ({ project, idx, total }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.18 });
  const isReversed = idx % 2 === 1;

  return (
    <motion.article
      ref={cardRef}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-12 border-t border-borderClr ${
        idx === 0 ? "border-t-0 pt-0" : ""
      }`}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: easeOutExpo as unknown as Easing[] }}
    >
      <div
        className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <div
          className="bg-whiteSec border border-borderClr p-2.5 rounded-xs group overflow-hidden"
          data-cursor="View"
        >
          <div className="overflow-hidden bg-[#141414] aspect-[16/10] flex items-center justify-center">
            <img
              src={project.imageUrl}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 pt-3">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 bg-bg border border-borderClr text-secondary text-[11px] rounded-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <div className="text-xs text-muted font-mono mb-3">
          {idx + 1} / {total}
        </div>
        <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary tracking-tight mb-3">
          {project.title}
        </h3>
        <p className="text-secondary text-sm md:text-base leading-relaxed mb-6 max-w-[54ch]">
          {project.description}
        </p>

        <ul className="space-y-2.5 mb-8">
          {project.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-secondary">
              <ChevronRight
                size={15}
                className="text-accent mt-0.5 flex-shrink-0"
              />
              <span className="leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2.5">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-accent text-whiteSec rounded-xs text-xs font-medium hover:bg-accentHover transition-colors"
              data-cursor="Open"
            >
              <ExternalLink size={14} />
              Live demo
            </a>
          )}
          {project.links.code?.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-whiteSec border border-borderClr text-primary hover:border-accent hover:text-accent rounded-xs text-xs font-medium transition-colors"
            >
              <Code size={14} className="text-accent" />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

const Projects: React.FC<{ initialProjects?: Project[] }> = ({
  initialProjects,
}) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.25 });
  const [projects, setProjects] = useState<Project[]>(
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : SEED_PROJECTS
  );

  useEffect(() => {
    let active = true;
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          active &&
          data &&
          Array.isArray(data.projects) &&
          data.projects.length > 0
        ) {
          setProjects(data.projects);
        }
      })
      .catch(() => {
        // Keep initialProjects / fallback if request fails
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-bg border-t border-borderClr"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo as unknown as Easing[] }}
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary tracking-tight leading-[1.08]">
              Selected work
            </h2>
            <p className="text-secondary max-w-xl mt-4 text-base leading-relaxed">
              Backend-heavy systems, real-time collaborative tools, and AI
              workflows built from architecture to deployment.
            </p>
          </div>
          <a
            href="https://github.com/gouravmalviya445"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accentHover transition-colors border-b border-accent/30 hover:border-accent pb-0.5 self-start md:self-auto"
          >
            All repositories
            <ExternalLink size={14} />
          </a>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id ?? project.title}
              project={project}
              idx={idx}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
