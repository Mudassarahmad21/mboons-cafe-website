"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/cn";

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
};

export function FaqAccordion({
  items,
  defaultOpenId,
}: {
  items: readonly FaqEntry[];
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="border-border divide-border divide-y border-y">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-display text-xl font-medium tracking-[-0.01em] sm:text-2xl">
                {item.question}
              </span>
              <span
                className={cn(
                  "border-border flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-baby-blue-deep bg-baby-blue text-brown"
                    : "group-hover:border-brown",
                )}
              >
                {isOpen ? (
                  <Minus size={15} aria-hidden="true" />
                ) : (
                  <Plus size={15} aria-hidden="true" />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-brown-muted max-w-[68ch] pb-5 text-sm leading-relaxed sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
