"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionHeading label="Work History" title="Experience"
          subtitle="Real-world exposure shaping my skills and professional mindset." />
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px hidden md:block opacity-20"
            style={{ background: "linear-gradient(to bottom, #D4AF37, transparent)" }} />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div key={exp.company} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex gap-6 md:pl-16">
                <div className="absolute left-5 top-7 w-6 h-6 rounded-full hidden md:flex items-center justify-center"
                  style={{
                    background: exp.current ? "linear-gradient(135deg, #D4AF37, #F5E17A)" : "rgba(212,175,55,0.1)",
                    border: "2px solid rgba(212,175,55,0.4)",
                    boxShadow: exp.current ? "0 0 14px rgba(212,175,55,0.4)" : "none",
                  }}>
                  <Briefcase size={11} color={exp.current ? "#121212" : "#D4AF37"} />
                </div>
                <div className="flex-1 glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold mb-1" style={{ color: "#F5F5F7" }}>{exp.role}</h3>
                      <p className="font-medium" style={{ color: "#D4AF37" }}>{exp.company}</p>
                    </div>
                    {exp.current && (
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium shrink-0 self-start"
                        style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", color: "#D4AF37" }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />Current
                      </span>
                    )}
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-sm" style={{ color: "#A1A1AA" }}>
                        <CheckCircle2 size={14} className="shrink-0 mt-0.5" style={{ color: "#D4AF37" }} />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
