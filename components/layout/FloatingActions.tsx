"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { cafe } from "@/content/cafe";
import { cn } from "@/lib/cn";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={cn(
          "border-border bg-cream/95 text-brown hover:border-brown flex size-11 cursor-pointer items-center justify-center rounded-full border shadow-md backdrop-blur transition-all duration-300",
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>

      <a
        href={cafe.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MB'OONs on WhatsApp"
        className="border-baby-blue-deep bg-brown text-cream hover:bg-brown-deep inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide shadow-lg transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle
          size={16}
          aria-hidden="true"
          className="text-baby-blue"
        />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
