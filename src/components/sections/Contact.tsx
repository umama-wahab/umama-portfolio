"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mlgkovwn";


type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputBase =
    "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300";
  const inputStyle = {
  background: "rgba(255,255,255,0.04)",
  borderWidth: "1px",
  borderStyle: "solid" as const,
  borderColor: "rgba(255,255,255,0.08)",
  color: "#F5F5F7",
};
  const inputFocusStyle = (focused: boolean) =>
    focused
      ? { ...inputStyle, borderColor: "rgba(212,175,55,0.5)", boxShadow: "0 0 12px rgba(212,175,55,0.1)" }
      : inputStyle;
      

  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Get In Touch" title="Contact"
          subtitle="Have a project in mind or want to connect? My inbox is always open." />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Info card */}
          <GlassCard className="p-8" delay={0.1}>
            <h3 className="font-display text-2xl font-bold mb-2" style={{ color: "#F5F5F7" }}>
              Let&apos;s work together
            </h3>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "#A1A1AA" }}>
              Whether it&apos;s a freelance project, internship opportunity, or just a
              conversation about tech — I&apos;d love to hear from you.
            </p>

            <div className="space-y-3">
              {[
                { icon: <Mail size={16} />, label: "Email", value: "umamawahab412@gmail.com", href: "https://mail.google.com/mail/?view=cm&to=umamawahab412@gmail.com" },
                { icon: <Github size={16} />, label: "GitHub", value: "github.com/umama-wahab", href: "https://github.com/umama-wahab/" },
                { icon: <Linkedin size={16} />, label: "LinkedIn", value: "linkedin.com/in/umama-wahab", href: "https://www.linkedin.com/in/umama-wahab" },
              ].map((item) => (
                <a key={item.label} href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-300"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.25)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", color: "#D4AF37" }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: "#A1A1AA" }}>{item.label}</p>
                    <p className="text-sm font-medium transition-colors duration-300 group-hover:text-[#D4AF37]" style={{ color: "#F5F5F7" }}>
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </GlassCard>

          {/* Form */}
          <GlassCard className="p-8" delay={0.2}>
            <h3 className="font-display text-xl font-bold mb-6" style={{ color: "#F5F5F7" }}>
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-mono mb-2 uppercase tracking-widest" style={{ color: "#A1A1AA" }}>
                  Name
                </label>
                <input type="text" required placeholder="Your name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                   autoComplete="off"
                  className={inputBase} style={inputFocusStyle(focused === "name")}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono mb-2 uppercase tracking-widest" style={{ color: "#A1A1AA" }}>
                  Email
                </label>
                <input type="email" required placeholder="your@email.com" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                   autoComplete="off"
                  className={inputBase} style={inputFocusStyle(focused === "email")}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono mb-2 uppercase tracking-widest" style={{ color: "#A1A1AA" }}>
                  Message
                </label>
                <textarea required rows={5} placeholder="Tell me about your project or opportunity..."
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                   autoComplete="off"
                  className={`${inputBase} resize-none`} style={inputFocusStyle(focused === "message")}
                />
              </div>

              {/* Submit */}
              <motion.button type="submit" disabled={status === "loading" || status === "success"}
                whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
                whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
                className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-80"
                style={{
                  background: status === "success" ? "rgba(212,175,55,0.15)" : status === "error" ? "rgba(239,68,68,0.15)" : "#D4AF37",
                  color: status === "success" ? "#D4AF37" : status === "error" ? "#ef4444" : "#121212",
                  border: status === "success" ? "1px solid rgba(212,175,55,0.4)" : status === "error" ? "1px solid rgba(239,68,68,0.4)" : "none",
                  boxShadow: status === "idle" ? "0 0 20px rgba(212,175,55,0.25)" : "none",
                }}>
                {status === "success" && <><CheckCircle size={16} /> Message Sent — Check your inbox soon!</>}
                {status === "error" && <><AlertCircle size={16} /> Something went wrong. Try again.</>}
                {status === "loading" && <div className="w-5 h-5 border-2 border-[#121212]/30 border-t-[#121212] rounded-full animate-spin" />}
                {status === "idle" && <><Send size={16} /> Send Message</>}
              </motion.button>

              {status === "idle" && (
                <p className="text-center text-xs" style={{ color: "#A1A1AA" }}>
                  Message is sent directly to{" "}
                  <span style={{ color: "#D4AF37" }}>umamawahab412@gmail.com</span>
                </p>
              )}
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
