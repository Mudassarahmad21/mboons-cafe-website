"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/cn";

type TextRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
};

export function TextReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.78,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            }),
      });
    }, el);

    return () => ctx.revert();
  }, [delay, immediate]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
