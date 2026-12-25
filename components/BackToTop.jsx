"use client";
import { useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 300));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="group fixed bottom-6 right-6 z-30 md:bottom-8 md:right-8 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur-md transition-colors hover:text-accent"
        >
          {/* Vòng nền và vòng tiến độ */}
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90 text-accent">
            <circle cx="24" cy="24" r="22" fill="none" stroke="white" strokeOpacity="0.12" strokeWidth="2" />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={18} className="transition-transform group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}