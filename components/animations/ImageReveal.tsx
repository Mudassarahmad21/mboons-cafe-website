"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/cn";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  parallax?: boolean;
};

export function ImageReveal({
  children,
  className,
  immediate = false,
  parallax = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(el, {
        clipPath: "inset(8% 0% 8% 0% round 16px)",
        scale: 1.04,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "clipPath,transform",
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }),
      });

      if (parallax) {
        const innerImg = el.querySelector("img");
        if (innerImg) {
          gsap.fromTo(
            innerImg,
            { yPercent: -4, scale: 1.08 },
            {
              yPercent: 4,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, parallax]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
