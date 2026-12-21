import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cafe } from "@/content/cafe";
import { Button } from "@/components/ui/button";
import { OpenStatusBadge } from "@/components/ui/open-status-badge";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import heroSpreadImage from "@/public/images/hero/hero-spread.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
      <div className="site-container grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="relative z-10 max-w-2xl">
          <TextReveal
            immediate
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <OpenStatusBadge
              openHour24={cafe.openHour24}
              closeHour24={cafe.closeHour24}
            />
            <span className="text-brown-muted inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase">
              <MapPin
                size={13}
                aria-hidden="true"
                className="text-baby-blue-deep"
              />
              {cafe.shortAddress}
            </span>
          </TextReveal>

          <TextReveal immediate delay={0.05}>
            <h1 className="font-display text-[clamp(3.6rem,9vw,6.8rem)] leading-[0.88] font-medium tracking-[-0.04em]">
              MB&apos;OONs
              <span className="text-baby-blue-deep">.</span>
            </h1>
            <p className="font-display text-brown mt-4 text-2xl leading-[1.15] font-normal italic sm:text-3xl lg:text-[2.35rem]">
              Crafted coffee, hearth-baked pizza &amp; warm comfort plates until
              2:00 AM.
            </p>
          </TextReveal>

          <TextReveal immediate delay={0.12}>
            <p className="text-brown-muted mt-5 max-w-[48ch] text-base leading-relaxed sm:text-lg">
              An all-day neighborhood cafe and kitchen on MM Alam Road—moving
              effortlessly from morning espresso and Kashmiri chai to flaky
              paratha rolls, shawarma, crispy burgers, and twelve oven-blistered
              pizzas.
            </p>
          </TextReveal>

          <TextReveal
            immediate
            delay={0.18}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button href="/menu" variant="primary" className="px-7">
              View Menu
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href="/reservations" variant="dark" className="px-7">
              Reserve a Table
            </Button>
            <Link
              href="/about"
              className="text-brown-muted hover:text-brown decoration-baby-blue px-2 py-2 text-sm font-medium underline underline-offset-4 transition-colors"
            >
              Our Story
            </Link>
          </TextReveal>

          <div className="border-border mt-10 grid grid-cols-3 gap-4 border-t pt-6">
            <div>
              <p className="text-brown-muted text-[11px] font-semibold tracking-[0.15em] uppercase">
                Hours
              </p>
              <p className="mt-1 text-sm font-medium sm:text-base">
                {cafe.openingHours}
              </p>
            </div>
            <div>
              <p className="text-brown-muted text-[11px] font-semibold tracking-[0.15em] uppercase">
                Kitchen
              </p>
              <p className="mt-1 text-sm font-medium sm:text-base">
                7 Menu Craft Lines
              </p>
            </div>
            <div>
              <p className="text-brown-muted text-[11px] font-semibold tracking-[0.15em] uppercase">
                Location
              </p>
              <p className="mt-1 text-sm font-medium sm:text-base">
                Block P, Gulberg 2
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <ImageReveal
            immediate
            parallax
            className="bg-surface border-border relative aspect-[16/11] rounded-3xl border shadow-[var(--shadow-2)] lg:aspect-[1.08/1]"
          >
            <Image
              src={heroSpreadImage}
              alt="MB'OONs candlelit table spread with rosetta latte, shawarma, crispy burger, and house dipping sauces"
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover"
            />
          </ImageReveal>

          <div className="bg-brown-deep/95 text-cream border-border-dark mt-4 flex items-center justify-between gap-4 rounded-2xl border p-4 shadow-[var(--shadow-1)] sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:max-w-xs sm:backdrop-blur-md">
            <div>
              <p className="text-baby-blue text-[11px] font-semibold tracking-[0.18em] uppercase">
                House Dips Included
              </p>
              <p className="font-display mt-0.5 text-lg font-medium">
                White · Smoked Red · Herb Green
              </p>
            </div>
            <Link
              href="/menu?category=sauces"
              aria-label="Explore MB'OONs signature sauces"
              className="bg-baby-blue text-brown hover:bg-baby-blue-deep flex size-10 shrink-0 items-center justify-center rounded-full transition-colors"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
