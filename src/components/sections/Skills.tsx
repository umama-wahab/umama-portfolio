"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="What I Work With" title="Skills & Technologies"
          subtitle="A curated toolkit built through academic projects, internships, and self-directed learning." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="glass rounded-2xl p-6 group relative overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
                  {cat.icon}
                </div>
                <h3 className="font-display text-base font-semibold" style={{ color: "#F5F5F7" }}>{cat.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <motion.span key={skill.name} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 + j * 0.05 }}
                    whileHover={{ scale: 1.08 }}
                    className="px-3 py-1.5 rounded-xl text-sm cursor-default transition-all duration-200"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#A1A1AA" }}
                    onMouseEnter={e => { const el = e.target as HTMLElement; el.style.background = "rgba(212,175,55,0.1)"; el.style.borderWidth = "1px"; el.style.borderStyle = "solid"; el.style.borderColor = "rgba(212,175,55,0.3)"; el.style.color = "#D4AF37"; }}
                    onMouseLeave={e => { const el = e.target as HTMLElement; el.style.background = "rgba(255,255,255,0.04)"; el.style.borderWidth = "1px"; el.style.borderStyle = "solid"; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.color = "#A1A1AA"; }}>
                    {skill.name}
                  </motion.span>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
