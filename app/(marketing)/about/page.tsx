import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Flame,
  Utensils,
} from "lucide-react";
import { cafe } from "@/content/cafe";
import { Button } from "@/components/ui/button";
import { OpenStatusBadge } from "@/components/ui/open-status-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import cafeInteriorImage from "@/public/images/gallery/cafe-interior.webp";
import kitchenCraftImage from "@/public/images/about/kitchen-craft.jpg";
import coffeeBarImage from "@/public/images/gallery/coffee-bar.webp";
import cafeTableImage from "@/public/images/gallery/cafe-table.webp";
import saucesTrioImage from "@/public/images/menu/sauces-trio.jpg";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story, food philosophy, and coffee culture behind MB'OONs on MM Alam Road, Gulberg 2, Lahore.",
};

const pillars = [
  {
    icon: Coffee,
    title: "Espresso & Chai Together",
    detail:
      "Equally serious about dialed-in lattes and cappuccinos as we are about slow-simmered milk tea and pistachio Kashmiri chai.",
  },
  {
    icon: Flame,
    title: "Prepared to Order",
    detail:
      "Hand-stretched pizza dough, crispy buttermilk fillets, and pan-griddled paratha rolls made fresh as orders arrive.",
  },
  {
    icon: Utensils,
    title: "Three House Sauces",
    detail:
      "MB'OONs White, Smoked Red, and Herb Green are prepared daily to unify our shawarmas, burgers, rolls, and crusts.",
  },
] as const;

export default function AboutPage() {
  return (
    <article>
      {/* Editorial Hero */}
      <header className="site-container py-12 sm:py-16 lg:py-20">
        <TextReveal immediate>
          <p className="editorial-kicker text-brown-muted mb-4">Our Story</p>
          <h1 className="font-display max-w-4xl text-5xl leading-[0.95] font-medium tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Where Lahore&apos;s coffee ritual meets late-night comfort food.
          </h1>
          <p className="text-brown-muted mt-6 max-w-[60ch] text-lg leading-relaxed">
            On MM Alam Road in Gulberg 2, MB&apos;OONs was shaped around a
            simple idea: you should never have to choose between a calm,
            warm-lit coffee house and a kitchen serving honest shawarma, crispy
            burgers, flaky paratha rolls, and oven-blistered pizza until 2:00
            AM.
          </p>
        </TextReveal>
      </header>

      {/* Full-bleed Interior Reveal */}
      <div className="site-container">
        <ImageReveal
          immediate
          parallax
          className="border-border relative h-[48vh] max-h-[640px] min-h-[320px] rounded-3xl border"
        >
          <Image
            src={cafeInteriorImage}
            alt="Inside MB'OONs cafe in Gulberg 2 showing warm timber tables and espresso counter"
            fill
            priority
            placeholder="blur"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </ImageReveal>
      </div>

      {/* Brand Story & Philosophy Split */}
      <section className="site-container py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="editorial-kicker text-brown-muted mb-3">
              Food Philosophy
            </p>
            <h2 className="font-display text-4xl leading-[1.04] font-medium sm:text-5xl">
              Approachable warmth, without cutting corners.
            </h2>
          </Reveal>

          <Reveal
            delay={0.08}
            className="text-brown-muted space-y-5 text-base leading-relaxed sm:text-lg"
          >
            <p>
              Great hospitality lives in everyday details: a cup of House Coffee
              poured hot enough to linger over, flatbread warmed on the griddle
              right before wrapping, and crust edges blistered fresh in high
              heat so the last slice stays crisp.
            </p>
            <p>
              Our menu balances international cafe staples—like Espresso,
              Cappuccino, Margherita, and Pepperoni—with flavors rooted in
              Lahore&apos;s own cravings, including Malai Boti, Bihari Kabab,
              Anday Wala Burger, Paratha Rolls, and Kashmiri Tea.
            </p>
          </Reveal>
        </div>

        <Reveal
          staggerSelector="[data-pillar]"
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                data-pillar
                className="bg-surface border-border rounded-3xl border p-7"
              >
                <span className="bg-baby-blue/35 border-baby-blue-deep/40 text-brown inline-flex size-11 items-center justify-center rounded-2xl border">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-2xl font-medium">
                  {pillar.title}
                </h3>
                <p className="text-brown-muted mt-2.5 text-sm leading-relaxed sm:text-base">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </Reveal>
      </section>

      {/* Kitchen & Coffee Experience Dark Band */}
      <section className="bg-brown text-cream py-16 sm:py-24">
        <div className="site-container space-y-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <ImageReveal className="border-border-dark relative aspect-[4/3] rounded-3xl border">
              <Image
                src={kitchenCraftImage}
                alt="Fresh dough stretched by hand in front of the glowing brick oven"
                fill
                quality={75}
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                loading="lazy"
                className="object-cover"
              />
            </ImageReveal>
            <Reveal>
              <p className="editorial-kicker text-baby-blue mb-3">
                Preparation &amp; Kitchen
              </p>
              <h2 className="font-display text-4xl font-medium sm:text-5xl">
                Dough, flame &amp; daily house dips.
              </h2>
              <p className="text-cream-muted mt-4 leading-relaxed">
                From twelve distinct pizza recipes to char-seared chicken
                shawarma and flaky griddled rolls, every dish is paired with our
                trio of signature dips—MB&apos;OONs White, Smoked Red, and Herb
                Green—mixed fresh in-house.
              </p>
              <div className="mt-7">
                <Button href="/menu" variant="primary">
                  Explore the Menu
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <p className="editorial-kicker text-baby-blue mb-3">
                Coffee &amp; Tea Culture
              </p>
              <h2 className="font-display text-4xl font-medium sm:text-5xl">
                From morning espresso to late-night Kashmiri chai.
              </h2>
              <p className="text-cream-muted mt-4 leading-relaxed">
                Whether you prefer a sharp espresso shot, a velvety cafe latte,
                or a steaming cup of pistachio-crowned Kashmiri tea after
                midnight, our beverage counter runs at full stride from 11:00 AM
                to 2:00 AM every day of the week.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/menu?category=coffee" variant="ghost-light">
                  Coffee Menu
                </Button>
                <Button href="/menu?category=tea" variant="ghost-light">
                  Tea Selection
                </Button>
              </div>
            </Reveal>
            <ImageReveal className="border-border-dark relative order-1 aspect-[4/3] rounded-3xl border lg:order-2">
              <Image
                src={coffeeBarImage}
                alt="Three latte art and iced coffee drinks shared over an oak table"
                fill
                quality={75}
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                loading="lazy"
                className="object-cover"
              />
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Atmosphere & Highlights */}
      <section className="site-container py-16 sm:py-24">
        <SectionHeading
          eyebrow="Atmosphere"
          title="Designed for unhurried tables."
          action={
            <Button href="/gallery" variant="ghost">
              Full Photo Gallery
            </Button>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-[1.3fr_0.7fr]">
          <ImageReveal className="border-border relative aspect-[16/10] rounded-3xl border">
            <Image
              src={cafeTableImage}
              alt="MB'OONs dining room arranged with wooden tables and black chairs"
              fill
              quality={75}
              sizes="(max-width: 768px) 100vw, 65vw"
              placeholder="blur"
              loading="lazy"
              className="object-cover"
            />
          </ImageReveal>
          <ImageReveal className="border-border relative aspect-square rounded-3xl border md:aspect-auto">
            <Image
              src={saucesTrioImage}
              alt="MB'OONs signature dipping bowls of White, Smoked Red, and Herb Green sauces"
              fill
              quality={75}
              sizes="(max-width: 768px) 100vw, 35vw"
              placeholder="blur"
              loading="lazy"
              className="object-cover"
            />
          </ImageReveal>
        </div>

        <div className="bg-surface border-border mt-12 rounded-3xl border p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-3xl font-medium">
              Gulberg 2 Details
            </h3>
            <OpenStatusBadge
              openHour24={cafe.openHour24}
              closeHour24={cafe.closeHour24}
            />
          </div>
          <dl className="border-border mt-6 grid gap-6 border-t pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-brown-muted text-xs font-semibold tracking-wider uppercase">
                Address
              </dt>
              <dd className="mt-1.5 text-sm font-medium">{cafe.address}</dd>
            </div>
            <div>
              <dt className="text-brown-muted text-xs font-semibold tracking-wider uppercase">
                Hours
              </dt>
              <dd className="mt-1.5 text-sm font-medium">
                {cafe.openingHours}, full week
              </dd>
            </div>
            <div>
              <dt className="text-brown-muted text-xs font-semibold tracking-wider uppercase">
                Direct Contact
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-4 text-sm font-medium">
                <a
                  href={`tel:${cafe.phone}`}
                  className="decoration-baby-blue underline underline-offset-4"
                >
                  {cafe.phone}
                </a>
                <Link
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="decoration-baby-blue inline-flex items-center gap-1 underline underline-offset-4"
                >
                  Directions
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <ReservationCTA />
    </article>
  );
}
