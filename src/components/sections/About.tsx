"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Lightbulb, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const traits = [
  { icon: <Code2 size={20} />, title: "Full-Stack Development", desc: "Building end-to-end web applications with React, Next.js, and modern backend technologies." },
  { icon: <Layers size={20} />, title: "UI/UX Design", desc: "Crafting intuitive, visually elegant interfaces using Figma and design-first thinking." },
  { icon: <Lightbulb size={20} />, title: "Problem Solving", desc: "Tackling complex engineering challenges with structured algorithms and creative approaches." },
  { icon: <Users size={20} />, title: "Team Collaboration", desc: "Working effectively in agile teams, contributing to shared goals and clean codebases." },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Who I Am" title="About Me"
          subtitle="A passionate engineer building meaningful software at the intersection of design and technology." />
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <GlassCard className="p-8" delay={0.1}>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono mb-4"
                style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", color: "#D4AF37" }}>
                ✦ Currently at NexSoft Solutions
              </div>
              <h3 className="font-display text-2xl font-bold mb-4" style={{ color: "#F5F5F7" }}>
                Building the future, one commit at a time.
              </h3>
            </div>
            <div className="space-y-4 leading-relaxed text-sm" style={{ color: "#A1A1AA" }}>
              <p>I&apos;m <span style={{ color: "#F5F5F7" }} className="font-medium">Umama Wahab</span>, a BS Software Engineering student at{" "}
                <span style={{ color: "#D4AF37" }} className="font-medium">National University of Science and Technology (NUST)</span> — one of Pakistan&apos;s most prestigious institutions.</p>
              <p>My passion lies at the intersection of <span style={{ color: "#D4AF37" }}>software engineering</span>, <span style={{ color: "#D4AF37" }}>full-stack development</span>, and <span style={{ color: "#D4AF37" }}>UI/UX design</span>. I believe great software is both technically excellent and beautifully crafted.</p>
              <p>Currently interning as a <span style={{ color: "#F5F5F7" }} className="font-medium">Full Stack Web Developer</span> at NexSoft Solutions, contributing to real-world production projects.</p>
              <p>Beyond code, I enjoy researching emerging technologies, designing product interfaces, and building projects that solve real problems.</p>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              {[{ label: "Projects Built", value: "9+" }, { label: "Technologies", value: "15+" }, { label: "Board Positions", value: "2×" }].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-2xl font-bold gradient-text">{s.value}</p>
                  <p className="text-xs mt-1" style={{ color: "#A1A1AA" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <GlassCard key={t.title} className="p-6" hover delay={0.1 + i * 0.1}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", color: "#D4AF37" }}>
                  {t.icon}
                </div>
                <h4 className="font-display text-base font-semibold mb-2" style={{ color: "#F5F5F7" }}>{t.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: "#A1A1AA" }}>{t.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
