"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";

type Filter = "All" | "Java" | "Web" | "Research" | "Design";
const filters: Filter[] = ["All", "Java", "Web", "Research", "Design"];

export default function Projects() {
  const [active, setActive] = useState<Filter>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading label="What I've Built" title="Projects"
          subtitle="A collection of engineering projects spanning systems, web apps, research, and design." />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)} className="relative px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300"
              style={{ color: active === f ? "#121212" : "#A1A1AA" }}>
              {active === f && (
                <motion.div layoutId="filterActive" className="absolute inset-0 rounded-xl"
                  style={{ background: "#D4AF37", boxShadow: "0 0 16px rgba(212,175,55,0.3)" }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
              )}
              {active !== f && (
                <span className="absolute inset-0 rounded-xl glass" />
              )}
              <span className="relative font-semibold">{f}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div key={project.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.3 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="glass rounded-2xl p-6 flex flex-col group relative overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
                    {project.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono"
                    style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.15)", color: "#D4AF37" }}>
                    {project.category}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold mb-3 transition-colors duration-300 group-hover:text-[#D4AF37]"
                  style={{ color: "#F5F5F7" }}>
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "#A1A1AA" }}>{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => <span key={t} className="tag-pill">{t}</span>)}
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ background: "linear-gradient(90deg, #D4AF37, transparent)" }} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
