import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { cafe } from "@/content/cafe";
import { faqItems } from "@/content/faq";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { OpenStatusBadge } from "@/components/ui/open-status-badge";
import { ReservationForm } from "@/components/ui/reservation-form";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import cafeTableImage from "@/public/images/gallery/cafe-table.webp";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Request a table at MB'OONs on MM Alam Road, Gulberg 2, Lahore. Open daily 11:00 AM–2:00 AM for coffee, dinner, and late-night gatherings.",
};

export default function ReservationsPage() {
  const reservationFaqs = faqItems.filter(
    (item) => item.scope === "reservations" || item.id === "hours-late-night",
  );

  return (
    <>
      <section className="site-container pt-12 pb-10 sm:pt-16 sm:pb-14">
        <TextReveal immediate>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <p className="editorial-kicker text-brown-muted">Table Requests</p>
            <OpenStatusBadge
              openHour24={cafe.openHour24}
              closeHour24={cafe.closeHour24}
            />
          </div>
          <h1 className="font-display max-w-4xl text-5xl leading-[0.94] font-medium tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Reserve a table in Gulberg 2.
          </h1>
          <p className="text-brown-muted mt-4 max-w-[58ch] text-base leading-relaxed sm:text-lg">
            Planning an afternoon espresso catch-up, family dinner, or midnight
            pizza table? Send your preferred date and time below. Every request
            is reviewed and confirmed directly by our cafe team.
          </p>
        </TextReveal>
      </section>

      <section className="site-container pb-16 sm:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal className="bg-surface border-border rounded-3xl border p-6 sm:p-10">
            <div className="border-border mb-6 flex items-start gap-3 border-b pb-5">
              <ShieldCheck
                size={20}
                aria-hidden="true"
                className="text-baby-blue-deep mt-0.5 shrink-0"
              />
              <p className="text-brown-muted text-sm leading-relaxed">
                Submitting this form sends a table request to our team—it does
                not lock an instant automated booking. We will confirm your
                seating by phone or WhatsApp.
              </p>
            </div>
            <ReservationForm />
          </Reveal>

          <aside className="grid gap-6">
            <div className="border-border relative aspect-[16/10] overflow-hidden rounded-3xl border">
              <Image
                src={cafeTableImage}
                alt="MB'OONs dining room set with round timber tables and warm lighting"
                fill
                quality={75}
                sizes="(max-width: 1024px) 100vw, 40vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>

            <div className="bg-brown text-cream rounded-3xl p-6 sm:p-8">
              <p className="editorial-kicker text-baby-blue mb-3">
                Prefer Direct Contact?
              </p>
              <h2 className="font-display text-3xl font-medium">
                Same-day &amp; group bookings (12+ guests)
              </h2>
              <p className="text-cream-muted mt-3 text-sm leading-relaxed">
                Need an immediate table within the next hour or planning a
                larger celebration? Call or message our counter directly.
              </p>
              <dl className="border-border-dark mt-5 grid gap-3 border-t pt-5 text-sm">
                <div className="flex items-center gap-2.5">
                  <Clock
                    size={15}
                    className="text-baby-blue shrink-0"
                    aria-hidden="true"
                  />
                  <span>Daily · {cafe.openingHours}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin
                    size={15}
                    className="text-baby-blue mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{cafe.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone
                    size={15}
                    className="text-baby-blue shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${cafe.phone}`}
                    className="decoration-baby-blue underline underline-offset-4"
                  >
                    {cafe.phone}
                  </a>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={cafe.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="min-h-10 px-5 py-2 text-sm"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  WhatsApp Counter
                </Button>
                <Button
                  href={`tel:${cafe.phone}`}
                  variant="ghost-light"
                  className="min-h-10 px-5 py-2 text-sm"
                >
                  Call Now
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-surface border-border border-t py-16 sm:py-20">
        <div className="site-container max-w-4xl">
          <p className="editorial-kicker text-brown-muted mb-2">
            Booking Notes
          </p>
          <h2 className="font-display mb-6 text-3xl font-medium sm:text-5xl">
            Reservation questions
          </h2>
          <FaqAccordion
            items={reservationFaqs}
            defaultOpenId={reservationFaqs[0]?.id}
          />
        </div>
      </section>
    </>
  );
}
