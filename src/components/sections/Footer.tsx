"use client";

import { Github, Linkedin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 py-10 px-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-6xl mx-auto glass rounded-2xl px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-lg gradient-text mb-1">Umama Wahab</p>
            <p className="text-xs" style={{ color: "#A1A1AA" }}>
              © 2026 · Built with Next.js, Tailwind CSS &amp; Framer Motion
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: "#A1A1AA" }}>
            <span>Made with</span>
            <Heart size={12} style={{ color: "#D4AF37" }} fill="#D4AF37" />
            <span>by Umama</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { href: "https://github.com/umama-wahab/", icon: <Github size={18} />, label: "GitHub" },
              { href: "https://www.linkedin.com/in/umama-wahab", icon: <Linkedin size={18} />, label: "LinkedIn" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="p-2.5 rounded-xl transition-all duration-200 hover:bg-white/5"
                style={{ color: "#A1A1AA" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#D4AF37")}
                onMouseLeave={e => (e.currentTarget.style.color = "#A1A1AA")}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
