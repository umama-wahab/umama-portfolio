"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navItems.map((item) => item.href.slice(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 120) { setActive(section); break; }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav initial={{ y: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
        <div className={`mx-4 md:mx-8 lg:mx-16 rounded-2xl transition-all duration-300 ${scrolled ? "glass px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]" : "px-6 py-3"}`}>
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <motion.button onClick={() => scrollTo("#home")} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="font-display text-xl font-bold gradient-text">UW</motion.button>

            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <button key={item.href} onClick={() => scrollTo(item.href)}
                    className="relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-xl"
                    style={{ color: isActive ? "#D4AF37" : "#A1A1AA" }}>
                    {isActive && (
                      <motion.div layoutId="navActive" className="absolute inset-0 rounded-xl"
                        style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.25)" }}
                        transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              {[
                { href: "https://github.com/umama-wahab/", icon: <Github size={18} />, label: "GitHub" },
                { href: "https://www.linkedin.com/in/umama-wahab", icon: <Linkedin size={18} />, label: "LinkedIn" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="p-2 rounded-xl transition-all duration-200 hover:bg-white/5"
                  style={{ color: "#A1A1AA" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#D4AF37")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#A1A1AA")}>
                  {s.icon}
                </a>
              ))}
              <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-xl transition-all duration-200 hover:bg-white/5" style={{ color: "#A1A1AA" }}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
            className="fixed top-20 left-4 right-4 z-40 glass rounded-2xl p-4 shadow-2xl lg:hidden">
            {navItems.map((item, i) => (
              <motion.button key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }} onClick={() => scrollTo(item.href)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-white/5"
                style={{ color: active === item.href.slice(1) ? "#D4AF37" : "#A1A1AA" }}>
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
