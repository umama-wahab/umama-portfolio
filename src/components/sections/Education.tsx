"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionHeading label="Academic Background" title="Education"
          subtitle="A strong academic foundation built on consistency and a passion for learning." />
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px hidden md:block opacity-20"
            style={{ background: "linear-gradient(to bottom, #D4AF37, transparent)" }} />
          <div className="space-y-6">
            {education.map((edu, i) => (
              <motion.div key={edu.degree} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex gap-6 md:pl-16">
                <div className="absolute left-5 top-6 w-6 h-6 rounded-full hidden md:flex items-center justify-center"
                  style={{
                    background: i === 0 ? "linear-gradient(135deg, #D4AF37, #F5E17A)" : "rgba(212,175,55,0.15)",
                    border: "2px solid rgba(212,175,55,0.4)",
                    boxShadow: i === 0 ? "0 0 12px rgba(212,175,55,0.4)" : "none",
                  }}>
                  {i === 0 ? <GraduationCap size={12} color="#121212" /> : <Award size={12} color="#D4AF37" />}
                </div>
                <div className="flex-1 glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold mb-1" style={{ color: "#F5F5F7" }}>{edu.degree}</h3>
                      <p className="text-sm" style={{ color: "#A1A1AA" }}>{edu.institution}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono shrink-0 self-start"
                      style={{
                        background: i === 0 ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.05)",
                        border: i === 0 ? "1px solid rgba(212,175,55,0.3)" : "1px solid rgba(255,255,255,0.08)",
                        color: i === 0 ? "#D4AF37" : "#A1A1AA",
                      }}>
                      {edu.status}
                    </span>
                  </div>
                  {edu.achievement && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm mt-3"
                      style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)" }}>
                      <span>🥉</span>
                      <span className="font-medium" style={{ color: "#D4AF37" }}>{edu.achievement}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
