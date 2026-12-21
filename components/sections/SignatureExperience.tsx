"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { getGsap, prefersReducedMotion } from "@/lib/animations";
import coffeeBarImage from "@/public/images/gallery/coffee-bar.webp";
import kitchenCraftImage from "@/public/images/about/kitchen-craft.jpg";
import saucesTrioImage from "@/public/images/menu/sauces-trio.jpg";

const chapters = [
  {
    number: "01",
    label: "Espresso & Chai Bar",
    title: "Dialed-in pours from midday to 2:00 AM",
    body: "Whether it is a smooth House Coffee before afternoon work, a velvety Cappuccino, or pistachio-topped Kashmiri Noon Chai after midnight, every cup is steamed and brewed fresh to order.",
    href: "/menu?category=coffee",
    cta: "Explore Coffee & Tea",
    image: coffeeBarImage,
    alt: "Hands holding freshly poured lattes and iced coffee over an oak table",
  },
  {
    number: "02",
    label: "From the Hearth & Griddle",
    title: "Hand-stretched dough, flaky parathas & crisp fillets",
    body: "Our kitchen pairs classic cafe staples with Lahore favorites—twelve pizza varieties from Malai Boti to Margherita alongside char-grilled chicken shawarmas, wraps, and buttermilk zingers.",
    href: "/menu?category=pizza",
    cta: "See All 12+ Pizzas",
    image: kitchenCraftImage,
    alt: "Artisan chef stretching fresh pizza dough in front of a glowing brick oven",
  },
  {
    number: "03",
    label: "The Three House Dips",
    title: "MB'OONs White, Smoked Red & Herb Green",
    body: "Every roll, burger, shawarma, and blistered crust edge comes alive with our three signature sauces—garlicky white emulsion, smoky red chili, and vibrant fresh mint-coriander.",
    href: "/menu?category=sauces",
    cta: "Meet the Sauces",
    image: saucesTrioImage,
    alt: "Three ceramic bowls of white garlic, smoked red, and herb green dipping sauces",
  },
] as const;

export function SignatureExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll("[data-story-card]");
      cards.forEach((card) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-brown text-cream border-border-dark border-y py-16 sm:py-24 lg:py-28"
    >
      <div className="site-container grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="editorial-kicker text-baby-blue mb-4">
            Signature Experience
          </p>
          <h2 className="font-display text-4xl leading-[1] font-medium tracking-[-0.03em] sm:text-6xl">
            Built around warmth, flame &amp; unhurried flavor.
          </h2>
          <p className="text-cream-muted mt-5 max-w-[42ch] text-base leading-relaxed sm:text-lg">
            MB&apos;OONs bridges specialty coffee culture with bold comfort
            kitchen craft—designed for solo espresso breaks, family dinners, and
            late-night Gulberg tables.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-primary px-6">
              Read Our Philosophy
            </Link>
            <Link href="/reservations" className="btn btn-ghost-light px-6">
              Book a Table
            </Link>
          </div>
        </div>

        <div className="grid gap-10 sm:gap-12">
          {chapters.map((chapter) => (
            <article
              key={chapter.number}
              data-story-card
              className="bg-brown-deep/75 border-border-dark overflow-hidden rounded-3xl border"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-baby-blue font-display text-2xl font-semibold">
                    {chapter.number}
                  </span>
                  <span className="text-cream-muted text-xs font-semibold tracking-[0.18em] uppercase">
                    {chapter.label}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">
                  {chapter.title}
                </h3>
                <p className="text-cream-muted mt-3 max-w-[56ch] text-sm leading-relaxed sm:text-base">
                  {chapter.body}
                </p>
                <Link
                  href={chapter.href}
                  className="text-baby-blue hover:text-cream mt-5 inline-flex items-center gap-2 text-sm font-medium transition-colors"
                >
                  {chapter.cta}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
