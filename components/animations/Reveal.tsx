"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  staggerSelector?: string;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  staggerSelector,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const targets = staggerSelector
        ? el.querySelectorAll(staggerSelector)
        : [el];

      if (!targets.length) return;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.72,
        delay,
        stagger: staggerSelector ? 0.08 : 0,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, staggerSelector, y]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
