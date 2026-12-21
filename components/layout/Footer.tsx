import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { cafe } from "@/content/cafe";
import { OpenStatusBadge } from "@/components/ui/open-status-badge";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact", href: "/contact" },
];

const menuQuickLinks = [
  { label: "House Coffee & Espresso", href: "/menu?category=coffee" },
  { label: "Shawarma & Wraps", href: "/menu?category=shawarma%20%26%20wraps" },
  { label: "Burgers & Rolls", href: "/menu?category=burgers" },
  { label: "12+ Hearth Pizzas", href: "/menu?category=pizza" },
  { label: "Kashmiri & Milk Tea", href: "/menu?category=tea" },
  { label: "Signature Sauces", href: "/menu?category=sauces" },
];

export function Footer() {
  return (
    <footer className="bg-brown-deep text-cream border-baby-blue/40 border-t-2">
      <div className="site-container py-14 sm:py-20">
        <div className="border-border-dark grid gap-10 border-b pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1fr_1.1fr]">
          <div className="space-y-5">
            <Link
              href="/"
              className="font-display inline-flex items-baseline gap-1 text-4xl font-medium tracking-[-0.04em]"
            >
              <span>MB&apos;OONs</span>
              <span
                aria-hidden="true"
                className="bg-baby-blue inline-block size-2 rounded-full"
              />
            </Link>
            <p className="text-cream-muted max-w-[34ch] text-sm leading-relaxed">
              {cafe.tagline} Warm plates, dialed-in espresso, and late-night
              hospitality in the heart of Gulberg 2.
            </p>
            <OpenStatusBadge
              openHour24={cafe.openHour24}
              closeHour24={cafe.closeHour24}
              dark
            />
          </div>

          <div>
            <h2 className="text-baby-blue mb-4 text-xs font-semibold tracking-[0.18em] uppercase">
              Explore
            </h2>
            <nav
              aria-label="Footer navigation"
              className="grid gap-2.5 text-sm"
            >
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream-muted hover:text-baby-blue w-fit transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-baby-blue mb-4 text-xs font-semibold tracking-[0.18em] uppercase">
              Menu Highlights
            </h2>
            <nav
              aria-label="Menu category links"
              className="grid gap-2.5 text-sm"
            >
              {menuQuickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream-muted hover:text-baby-blue w-fit transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h2 className="text-baby-blue mb-4 text-xs font-semibold tracking-[0.18em] uppercase">
              Visit &amp; Contact
            </h2>
            <ul className="text-cream-muted grid gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="text-baby-blue mt-0.5 shrink-0"
                />
                <span>{cafe.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  size={16}
                  aria-hidden="true"
                  className="text-baby-blue shrink-0"
                />
                <span>Daily · {cafe.openingHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  size={16}
                  aria-hidden="true"
                  className="text-baby-blue shrink-0"
                />
                <a
                  href={`tel:${cafe.phone}`}
                  className="hover:text-baby-blue transition-colors"
                >
                  {cafe.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="text-baby-blue shrink-0"
                />
                <a
                  href={`mailto:${cafe.email}`}
                  className="hover:text-baby-blue transition-colors"
                >
                  {cafe.email}
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={cafe.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light min-h-10 px-4 py-2 text-xs"
              >
                Directions
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link
                href="/reservations"
                className="btn btn-primary min-h-10 px-4 py-2 text-xs"
              >
                Reserve
              </Link>
            </div>
          </div>
        </div>

        <div className="text-cream-muted flex flex-col items-start justify-between gap-3 pt-7 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MB&apos;OONs Lahore. All rights
            reserved.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <Link
              href="/freelance"
              className="text-baby-blue hover:text-cream font-medium underline underline-offset-4 transition-colors"
            >
              Malik Mudassar Ahmad
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
