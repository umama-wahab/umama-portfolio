"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-16">
      <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
        className="font-mono text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#D4AF37" }}>
        {label}
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: "#F5F5F7" }}>
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg max-w-2xl mx-auto" style={{ color: "#A1A1AA" }}>
          {subtitle}
        </motion.p>
      )}
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3 }}
        className="w-20 h-px mx-auto mt-6 rounded-full"
        style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)", boxShadow: "0 0 12px rgba(212,175,55,0.4)" }} />
    </div>
  );
}
