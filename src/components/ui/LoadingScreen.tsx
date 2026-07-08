"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); setTimeout(() => setLoading(false), 400); return 100; }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="loading-screen">
          <div className="text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="mb-8">
              <span className="font-display text-4xl font-bold gradient-text">UW</span>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-mono text-xs tracking-widest text-[#A1A1AA] uppercase mb-6">
              Loading Portfolio
            </motion.p>
            <div className="w-48 h-0.5 bg-white/5 rounded-full mx-auto overflow-hidden">
              <div className="h-full rounded-full transition-all duration-100" style={{ width: `${Math.min(progress, 100)}%`, background: "linear-gradient(90deg, #D4AF37, #F5E17A)", boxShadow: "0 0 8px rgba(212,175,55,0.6)" }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
