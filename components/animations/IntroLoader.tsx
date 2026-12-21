"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { prefersReducedMotion } from "@/lib/animations";

export function IntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    try {
      if (sessionStorage.getItem("mboons-intro-seen") === "1") return;
      sessionStorage.setItem("mboons-intro-seen", "1");
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 780);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="bg-brown-deep text-cream pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <span className="font-display text-5xl font-medium tracking-[-0.04em] sm:text-7xl">
              MB&apos;OONs
              <span className="text-baby-blue">.</span>
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.42,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-baby-blue/70 block h-px w-24 origin-center"
            />
            <span className="text-cream-muted text-xs tracking-[0.24em] uppercase">
              Gulberg 2 · Lahore
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
