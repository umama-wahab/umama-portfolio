"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Download, ArrowRight, Code2, Palette, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 relative">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm mb-6"
            style={{ color: "#A1A1AA" }}>
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            Available for opportunities
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4" style={{ color: "#F5F5F7" }}>
            Hi, I&apos;m{" "}<span className="gradient-text">Umama Wahab</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl font-medium mb-4" style={{ color: "#D4AF37" }}>
            Software Engineering Student · Full-Stack Developer Intern · UI/UX Designer
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "#A1A1AA" }}>
            I design and develop modern software solutions, from intuitive user experiences to scalable web applications.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10">
            <motion.a href="#projects" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
              style={{ background: "#D4AF37", color: "#121212", boxShadow: "0 0 24px rgba(212,175,55,0.3)" }}>
              View Projects <ArrowRight size={16} />
            </motion.a>
            <motion.a href="/resume.pdf" download whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm glass transition-all duration-300 hover:border-[#D4AF37]/40"
              style={{ color: "#F5F5F7" }}>
              Download Resume <Download size={16} />
            </motion.a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-4">
            {[
              { href: "https://github.com/umama-wahab/", icon: <Github size={20} />, label: "GitHub" },
              { href: "https://www.linkedin.com/in/umama-wahab", icon: <Linkedin size={20} />, label: "LinkedIn" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="p-3 glass rounded-xl transition-all duration-300"
                style={{
                  color: "#A1A1AA",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#D4AF37";
                  e.currentTarget.style.border = "1px solid rgba(212,175,55,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#A1A1AA";
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                }}
              >
                {s.icon}
              </a>
            ))}
            <span className="text-sm ml-2" style={{ color: "#A1A1AA" }}>github.com/umama-wahab</span>
          </motion.div>
        </div>

        {/* Right: Profile Card */}
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center lg:justify-end">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="relative">
            {/* Main card */}
            <div className="glass rounded-3xl p-8 w-80 md:w-96 relative overflow-hidden"
              style={{ border: "1px solid rgba(212,175,55,0.2)", boxShadow: "0 0 60px rgba(212,175,55,0.08), 0 30px 60px rgba(0,0,0,0.5)" }}>
              <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full opacity-10"
                style={{ background: "radial-gradient(circle, #D4AF37, transparent)" }} />

              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-24 h-24 rounded-full mb-4 flex items-center justify-center relative"
                  style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(212,175,55,0.05))", border: "2px solid rgba(212,175,55,0.35)", boxShadow: "0 0 30px rgba(212,175,55,0.15)" }}>
                  <span className="font-display font-bold text-2xl gradient-text">UW</span>
                </div>
                <h3 className="font-display text-xl font-bold mb-1" style={{ color: "#F5F5F7" }}>Umama Wahab</h3>
                <p className="text-sm font-medium mb-4" style={{ color: "#D4AF37" }}>Full Stack Web Developer Intern</p>
                <div className="px-4 py-2 rounded-xl text-xs font-mono"
                  style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.25)", color: "#D4AF37" }}>
                  @ NexSoft Solutions
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[{ label: "Projects", value: "9+" }, { label: "Skills", value: "15+" }, { label: "Board", value: "2×" }].map((s) => (
                  <div key={s.label} className="text-center p-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <p className="font-display text-lg font-bold gradient-text">{s.value}</p>
                    <p className="text-xs" style={{ color: "#A1A1AA" }}>{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {["React", "Next.js", "Java", "Figma"].map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
            </div>

            {/* Floating badges */}
            {[
              { icon: <Code2 size={14} />, label: "Full-Stack Dev", side: "-left-14 top-1/4", anim: { x: [0, 8, 0], rotate: [0, 3, 0] }, delay: 1 },
              { icon: <Palette size={14} />, label: "UI/UX Design", side: "-right-12 bottom-1/4", anim: { x: [0, -8, 0], rotate: [0, -3, 0] }, delay: 0.5 },
              { icon: <Sparkles size={12} />, label: "NUST", side: "-top-6 left-1/3", anim: { y: [0, -8, 0] }, delay: 2 },
            ].map((b) => (
              <motion.div key={b.label} animate={b.anim} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: b.delay }}
                className={`absolute ${b.side} glass rounded-2xl px-3 py-2 flex items-center gap-2`}
                style={{ border: "1px solid rgba(212,175,55,0.2)" }}>
                <span style={{ color: "#D4AF37" }}>{b.icon}</span>
                <span className="text-xs font-medium whitespace-nowrap" style={{ color: "#F5F5F7" }}>{b.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: "#A1A1AA", opacity: 0.5 }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1"
          style={{ border: "1px solid rgba(212,175,55,0.25)" }}>
          <div className="w-1 h-2 rounded-full" style={{ background: "#D4AF37" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
