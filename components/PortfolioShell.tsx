"use client";

import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import CodingStats from "@/components/CodingStats";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import type { Project } from "@/types";

export default function PortfolioShell({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  return (
    <SmoothScroll>
      <AnimatePresence>
        <motion.div
          className="min-h-screen bg-bg text-primary font-sans relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <CustomCursor />
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <Education />
            <CodingStats />
            <Skills />
            <Projects initialProjects={initialProjects} />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </SmoothScroll>
  );
}
