"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/cn";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled
            ? "border-border bg-cream/92 shadow-sm backdrop-blur-md"
            : "border-border/70 bg-cream/95",
        )}
      >
        <div className="site-container flex min-h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="MB'OONs home"
            className="group font-display flex items-baseline gap-1 text-2xl font-semibold tracking-[-0.04em] sm:text-[1.75rem]"
            onClick={() => setMobileOpen(false)}
          >
            <span>MB&apos;OONs</span>
            <span
              aria-hidden="true"
              className="bg-baby-blue-deep inline-block size-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors",
                    isActive
                      ? "text-brown"
                      : "text-brown-muted hover:text-brown",
                  )}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="bg-baby-blue-deep absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="/reservations"
              variant="primary"
              className="hidden min-h-10 px-5 py-2 text-sm sm:inline-flex"
            >
              Reserve a Table
            </Button>

            <button
              type="button"
              className="border-border hover:border-brown flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        pathname={pathname}
      />
    </>
  );
}
