"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Milestones" title="Achievements"
          subtitle="Recognition and milestones that reflect dedication and consistent effort." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, i) => (
            <motion.div key={ach.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
              className="glass rounded-2xl p-6 relative overflow-hidden group cursor-default"
              style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.06), transparent 70%)" }} />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                  style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
                  {ach.icon}
                </div>
                <h3 className="font-display text-lg font-bold mb-3 transition-colors duration-300 group-hover:text-[#D4AF37]"
                  style={{ color: "#F5F5F7" }}>{ach.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#A1A1AA" }}>{ach.description}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: "linear-gradient(90deg, #D4AF37, transparent)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
