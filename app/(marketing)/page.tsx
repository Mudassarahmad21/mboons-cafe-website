import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { cafe } from "@/content/cafe";
import { faqItems } from "@/content/faq";
import { galleryImages } from "@/content/gallery";
import { categoryShowcases, menuItems } from "@/content/menu";
import { REVIEWS_DEMO_NOTICE, reviews } from "@/content/reviews";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { OpenStatusBadge } from "@/components/ui/open-status-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { Hero } from "@/components/sections/Hero";
import { SignatureExperience } from "@/components/sections/SignatureExperience";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { HorizontalGallery } from "@/components/animations/HorizontalGallery";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import kitchenCraftImage from "@/public/images/about/kitchen-craft.jpg";
import cafeInteriorImage from "@/public/images/gallery/cafe-interior.webp";

export const metadata: Metadata = {
  title: "MB'OONs — Cafe, Coffee & Comfort Kitchen | Gulberg 2, Lahore",
  description:
    "Coffee, shawarma, wraps, burgers, paratha rolls, wood-fired pizza, and tea on MM Alam Road, Gulberg 2, Lahore. Open daily 11:00 AM–2:00 AM.",
};

export default function HomePage() {
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 6);
  const previewReviews = reviews.slice(0, 3);
  const previewFaqs = faqItems.slice(0, 4);

  return (
    <>
      <Hero />

      {/* 3. Brand Introduction */}
      <section className="bg-surface border-border border-y py-16 sm:py-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <ImageReveal className="border-border relative aspect-[4/3] rounded-3xl border">
            <Image
              src={kitchenCraftImage}
              alt="Fresh pizza dough stretched by hand beside a glowing brick oven at MB'OONs"
              fill
              quality={75}
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              loading="lazy"
              className="object-cover"
            />
          </ImageReveal>

          <Reveal className="max-w-xl">
            <p className="editorial-kicker text-brown-muted mb-3">
              Lahore Hospitality
            </p>
            <h2 className="font-display text-4xl leading-[1.02] font-medium tracking-[-0.025em] sm:text-5xl">
              An everyday table built for coffee mornings and midnight cravings.
            </h2>
            <p className="text-brown-muted mt-5 text-base leading-relaxed sm:text-lg">
              MB&apos;OONs brings together the pace of a neighborhood coffee bar
              and the generosity of a late-night comfort kitchen. Everything
              moves straight from espresso grouphead, stone hearth, or hot
              griddle to your table—without pretension.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/about" variant="dark">
                Discover MB&apos;OONs
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Link
                href="/gallery"
                className="text-brown hover:text-brown-muted decoration-baby-blue text-sm font-medium underline underline-offset-4 transition-colors"
              >
                See Inside the Space
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Featured Menu */}
      <section className="site-container py-16 sm:py-24">
        <SectionHeading
          eyebrow="Signature Selection"
          title="House favorites on the board."
          description="Six crowd-pleasing staples from our seven kitchen lines—priced with editable sample PKR figures."
          action={
            <Button href="/menu" variant="ghost">
              View Full Menu
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          }
        />

        <Reveal
          staggerSelector="[data-featured-item]"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredItems.map((item) => (
            <article
              key={item.id}
              data-featured-item
              className="group bg-surface-elevated border-border hover:border-baby-blue-deep flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-[var(--shadow-1)]"
            >
              <div className="bg-surface relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  quality={75}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {item.badge ? (
                  <div className="absolute top-3 left-3">
                    <Badge
                      variant="blue"
                      className="bg-cream/92 backdrop-blur-sm"
                    >
                      {item.badge}
                    </Badge>
                  </div>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-brown-muted text-[11px] font-semibold tracking-[0.15em] uppercase">
                        {item.category}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-medium">
                        {item.name}
                      </h3>
                    </div>
                    <span className="bg-surface border-border shrink-0 rounded-full border px-3 py-1 text-sm font-semibold">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="text-brown-muted mt-3 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={`/menu?category=${encodeURIComponent(item.category.toLowerCase())}`}
                  className="text-brown hover:text-baby-blue-deep mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Browse {item.category}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      {/* 5. Food Categories (Image-led navigation) */}
      <section className="bg-surface border-border border-t py-16 sm:py-24">
        <div className="site-container">
          <SectionHeading
            eyebrow="Explore By Craving"
            title="Six kitchens under one warm roof."
            description="Jump straight to any category on the menu—from freshly pulled espresso and Kashmiri chai to hearth-baked pies."
          />

          <Reveal
            staggerSelector="[data-cat-tile]"
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {categoryShowcases.map((cat) => (
              <Link
                key={cat.category}
                data-cat-tile
                href={`/menu?category=${encodeURIComponent(cat.category.toLowerCase())}`}
                className="group border-border relative aspect-[4/3] overflow-hidden rounded-3xl border"
              >
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  quality={75}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="from-brown-deep/90 via-brown-deep/35 absolute inset-0 bg-gradient-to-t to-transparent"
                />
                <div className="text-cream absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-3xl font-medium">
                      {cat.shortLabel}
                    </h3>
                    <span className="bg-baby-blue text-brown flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                  <p className="text-cream-muted mt-1.5 text-sm">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Signature Experience */}
      <SignatureExperience />

      {/* 7. Moving Food Gallery */}
      <HorizontalGallery
        images={galleryImages}
        title="Fresh from the bar &amp; kitchen"
        eyebrow="Moving Food Gallery"
      />

      {/* 8. About Preview */}
      <section className="site-container py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="order-2 max-w-xl lg:order-1">
            <p className="editorial-kicker text-brown-muted mb-3">
              Inside MB&apos;OONs
            </p>
            <h2 className="font-display text-4xl leading-[1.02] font-medium tracking-[-0.025em] sm:text-5xl">
              Timber tables, soft lighting &amp; room to linger.
            </h2>
            <p className="text-brown-muted mt-5 text-base leading-relaxed">
              Situated on MM Alam Road in Block P, Gulberg 2, our dining room is
              designed for unhurried conversation—whether you arrive at 11:00 AM
              for your first espresso or roll in past midnight with friends.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/about" variant="dark">
                Read Our Story
              </Button>
              <Button href="/gallery" variant="ghost">
                View Space Gallery
              </Button>
            </div>
          </Reveal>

          <ImageReveal
            parallax
            className="border-border relative order-1 aspect-[16/11] rounded-3xl border lg:order-2"
          >
            <Image
              src={cafeInteriorImage}
              alt="Inside the MB'OONs dining room with timber tables and espresso counter"
              fill
              quality={75}
              sizes="(max-width: 1024px) 100vw, 55vw"
              placeholder="blur"
              loading="lazy"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </section>

      {/* 9. Testimonials Preview */}
      <section className="bg-surface border-border border-y py-16 sm:py-24">
        <div className="site-container">
          <SectionHeading
            eyebrow="Guest Impressions"
            title="Notes from the dining room."
            description={REVIEWS_DEMO_NOTICE}
            action={
              <Button href="/reviews" variant="ghost">
                All Reviews
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            }
          />

          <Reveal
            staggerSelector="[data-review-card]"
            className="mt-10 grid gap-5 md:grid-cols-3"
          >
            {previewReviews.map((review) => (
              <article
                key={review.id}
                data-review-card
                className="bg-surface-elevated border-border flex flex-col justify-between rounded-2xl border p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                      className="flex gap-1"
                    >
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          size={15}
                          aria-hidden="true"
                          fill={i < review.rating ? "currentColor" : "none"}
                          className={
                            i < review.rating ? "text-brown" : "text-border"
                          }
                        />
                      ))}
                    </div>
                    <Badge variant="outline">{review.displayDate}</Badge>
                  </div>
                  <blockquote className="text-brown mt-4 text-sm leading-relaxed sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="border-border mt-6 border-t pt-4">
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-brown-muted text-xs">{review.category}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 10. Reservation CTA */}
      <ReservationCTA />

      {/* 11. Location & Opening Hours + 12. FAQ Preview */}
      <section className="site-container pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal className="bg-surface border-border flex flex-col justify-between rounded-3xl border p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="editorial-kicker text-brown-muted">
                  Visit Gulberg 2
                </p>
                <OpenStatusBadge
                  openHour24={cafe.openHour24}
                  closeHour24={cafe.closeHour24}
                />
              </div>
              <h2 className="font-display mt-4 text-3xl font-medium sm:text-4xl">
                Find us on MM Alam Road.
              </h2>

              <dl className="border-border mt-6 grid gap-4 border-t pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={17}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Address
                    </dt>
                    <dd className="mt-0.5 font-medium">{cafe.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    size={17}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Opening Hours
                    </dt>
                    <dd className="mt-0.5 font-medium">
                      {cafe.openingHours} · Full Week
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone
                    size={17}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-0.5 font-medium">
                      <a
                        href={`tel:${cafe.phone}`}
                        className="hover:text-baby-blue-deep decoration-baby-blue underline underline-offset-4"
                      >
                        {cafe.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={cafe.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark"
              >
                Open Google Maps
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="ghost">
                Contact Page
              </Button>
            </div>
          </Reveal>

          <Reveal>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="editorial-kicker text-brown-muted mb-2">
                  Quick Answers
                </p>
                <h2 className="font-display text-3xl font-medium sm:text-4xl">
                  Frequently asked.
                </h2>
              </div>
              <Link
                href="/contact#faq"
                className="text-brown-muted hover:text-brown decoration-baby-blue shrink-0 text-sm font-medium underline underline-offset-4"
              >
                All FAQs
              </Link>
            </div>
            <FaqAccordion
              items={previewFaqs}
              defaultOpenId={previewFaqs[0]?.id}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
