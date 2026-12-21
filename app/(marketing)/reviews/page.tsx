import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Info, Star } from "lucide-react";
import { REVIEWS_DEMO_NOTICE, reviews } from "@/content/reviews";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import heroSpreadImage from "@/public/images/hero/hero-spread.jpg";
import coffeeBarImage from "@/public/images/gallery/coffee-bar.webp";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Guest impressions and sample review showcase for MB'OONs Cafe & Restaurant on MM Alam Road, Gulberg 2, Lahore.",
};

export default function ReviewsPage() {
  const [featuredReview, ...otherReviews] = reviews;

  return (
    <>
      <section className="site-container pt-12 pb-10 sm:pt-16 sm:pb-14">
        <TextReveal immediate>
          <p className="editorial-kicker text-brown-muted mb-4">
            Guest Feedback
          </p>
          <h1 className="font-display max-w-4xl text-5xl leading-[0.94] font-medium tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Words from the table.
          </h1>
          <div className="bg-surface border-border mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border p-4 text-sm">
            <Info
              size={18}
              aria-hidden="true"
              className="text-baby-blue-deep mt-0.5 shrink-0"
            />
            <p className="text-brown-muted leading-relaxed">
              {REVIEWS_DEMO_NOTICE}
            </p>
          </div>
        </TextReveal>
      </section>

      {featuredReview ? (
        <section className="site-container pb-12 sm:pb-16">
          <div className="bg-brown text-cream grid items-center gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="blue" className="bg-baby-blue text-brown">
                  Featured Sample Note
                </Badge>
                <span className="text-cream-muted text-xs tracking-wider uppercase">
                  {featuredReview.category}
                </span>
              </div>
              <div
                role="img"
                aria-label={`${featuredReview.rating} out of 5 stars`}
                className="mt-5 flex gap-1.5"
              >
                {Array.from({ length: 5 }, (_, idx) => (
                  <Star
                    key={idx}
                    size={18}
                    aria-hidden="true"
                    fill={idx < featuredReview.rating ? "currentColor" : "none"}
                    className={
                      idx < featuredReview.rating
                        ? "text-baby-blue"
                        : "text-border-dark"
                    }
                  />
                ))}
              </div>
              <blockquote className="font-display mt-5 text-2xl leading-[1.2] font-normal italic sm:text-4xl">
                &ldquo;{featuredReview.quote}&rdquo;
              </blockquote>
              <div className="text-cream-muted mt-6 flex flex-wrap gap-x-4 text-sm">
                <span className="text-cream font-medium">
                  {featuredReview.name}
                </span>
                <time dateTime={featuredReview.date}>
                  {featuredReview.displayDate}
                </time>
              </div>
            </Reveal>

            <ImageReveal className="border-border-dark relative aspect-[16/11] rounded-2xl border">
              <Image
                src={heroSpreadImage}
                alt="MB'OONs table spread with latte, shawarma, crispy burger, and house sauces"
                fill
                quality={75}
                sizes="(max-width: 1024px) 100vw, 45vw"
                placeholder="blur"
                priority
                className="object-cover"
              />
            </ImageReveal>
          </div>
        </section>
      ) : null}

      <section className="site-container pb-16 sm:pb-24">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal
            staggerSelector="[data-review-item]"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {otherReviews.map((review) => (
              <article
                key={review.id}
                data-review-item
                className="bg-surface-elevated border-border rounded-3xl border p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                    className="flex gap-1"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        aria-hidden="true"
                        size={16}
                        strokeWidth={1.5}
                        fill={index < review.rating ? "currentColor" : "none"}
                        className={
                          index < review.rating ? "text-brown" : "text-border"
                        }
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="surface">{review.category}</Badge>
                    <Badge variant="outline">{review.displayDate}</Badge>
                  </div>
                </div>
                <blockquote className="text-brown mt-4 max-w-[62ch] text-base leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <div className="text-brown-muted border-border mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm">
                  <span className="text-brown font-medium">{review.name}</span>
                  <time dateTime={review.date}>{review.displayDate}</time>
                </div>
              </article>
            ))}
          </Reveal>

          <aside className="bg-surface border-border flex flex-col justify-between rounded-3xl border p-6 sm:p-8">
            <div>
              <div className="border-border relative aspect-square overflow-hidden rounded-2xl border">
                <Image
                  src={coffeeBarImage}
                  alt="Three latte art and iced coffee pours shared over a cafe table"
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <h2 className="font-display mt-6 text-3xl font-medium">
                Visited us on MM Alam Road?
              </h2>
              <p className="text-brown-muted mt-3 text-sm leading-relaxed">
                We welcome direct feedback on our coffee, kitchen dishes, and
                late-night service. Share a note with our Gulberg team anytime.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" variant="dark" className="w-full">
                Share Feedback
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
