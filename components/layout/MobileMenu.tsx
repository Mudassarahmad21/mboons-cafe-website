"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { cafe } from "@/content/cafe";
import { cn } from "@/lib/cn";

type NavItem = {
  label: string;
  href: string;
};

export function MobileMenu({
  open,
  onClose,
  links,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  links: readonly NavItem[];
  pathname: string;
}) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="bg-brown-deep text-cream fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto px-6 py-6 lg:hidden"
        >
          <div>
            <div className="border-border-dark flex items-center justify-between border-b pb-5">
              <Link
                href="/"
                onClick={onClose}
                className="font-display text-2xl font-semibold tracking-[-0.04em]"
              >
                MB&apos;OONs<span className="text-baby-blue">.</span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="border-border-dark hover:border-baby-blue flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="mt-8 grid gap-2"
            >
              {links.map((link, index) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * index,
                      duration: 0.26,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "border-border-dark/60 font-display flex items-center justify-between border-b py-3.5 text-3xl font-medium transition-colors",
                        isActive ? "text-baby-blue" : "hover:text-baby-blue",
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="opacity-50"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 grid gap-4 pt-4">
            <Link
              href="/reservations"
              onClick={onClose}
              className="btn btn-primary w-full justify-center"
            >
              Reserve a Table
            </Link>
            <div className="text-cream-muted flex flex-wrap items-center justify-between gap-3 text-xs">
              <span>{cafe.shortAddress}</span>
              <a
                href={`tel:${cafe.phone}`}
                className="text-baby-blue inline-flex items-center gap-1.5"
              >
                <Phone size={12} aria-hidden="true" />
                {cafe.phone}
              </a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
