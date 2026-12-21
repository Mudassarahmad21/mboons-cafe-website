"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { getGsap, prefersReducedMotion } from "@/lib/animations";

export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Keep touch devices on native momentum scrolling; use Lenis on fine-pointer desktops
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let cancelled = false;
    let destroyLenis: (() => void) | undefined;

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const { gsap, ScrollTrigger } = getGsap();
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      destroyLenis = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      destroyLenis?.();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
