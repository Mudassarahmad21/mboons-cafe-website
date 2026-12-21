import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cafe } from "@/content/cafe";
import { faqItems } from "@/content/faq";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ui/contact-form";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { OpenStatusBadge } from "@/components/ui/open-status-badge";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit MB'OONs on MM Alam Road, Block P, Gulberg 2, Lahore. Call +923049750253, send an inquiry, or open Google Maps directions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="site-container pt-12 pb-10 sm:pt-16 sm:pb-14">
        <TextReveal immediate>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <p className="editorial-kicker text-brown-muted">
              Gulberg 2 · Lahore
            </p>
            <OpenStatusBadge
              openHour24={cafe.openHour24}
              closeHour24={cafe.closeHour24}
              showDetail
            />
          </div>
          <h1 className="font-display max-w-4xl text-5xl leading-[0.94] font-medium tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Visit or message MB&apos;OONs.
          </h1>
          <p className="text-brown-muted mt-4 max-w-[58ch] text-base leading-relaxed sm:text-lg">
            Reach our MM Alam Road cafe directly by phone, WhatsApp, or email,
            or send a general or group-dining message below.
          </p>
        </TextReveal>
      </section>

      <section className="site-container pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="grid gap-6">
            <Reveal className="bg-surface border-border rounded-3xl border p-6 sm:p-8">
              <h2 className="font-display text-3xl font-medium">
                Cafe Directory
              </h2>
              <dl className="border-border mt-6 grid gap-5 border-t pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Address
                    </dt>
                    <dd className="mt-1 font-medium">{cafe.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    size={18}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Phone
                    </dt>
                    <dd className="mt-1 font-medium">
                      <a
                        href={`tel:${cafe.phone}`}
                        className="decoration-baby-blue underline underline-offset-4"
                      >
                        {cafe.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    size={18}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Email
                    </dt>
                    <dd className="mt-1 font-medium">
                      <a
                        href={`mailto:${cafe.email}`}
                        className="decoration-baby-blue underline underline-offset-4"
                      >
                        {cafe.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    size={18}
                    aria-hidden="true"
                    className="text-baby-blue-deep mt-0.5 shrink-0"
                  />
                  <div>
                    <dt className="text-brown-muted text-xs uppercase">
                      Opening Hours
                    </dt>
                    <dd className="mt-1 font-medium">
                      {cafe.openingHours}, seven days a week
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href={cafe.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp Us
                </Button>
                <Button
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                >
                  Google Maps
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </Reveal>

            <a
              href={cafe.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${cafe.address} in Google Maps`}
              className="group border-border block overflow-hidden rounded-3xl border"
            >
              <Image
                src="/images/gallery/map.svg"
                alt="Schematic street map highlighting MM Alam Road, Block P, Gulberg 2, Lahore"
                width={1200}
                height={620}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="bg-surface border-border flex items-center justify-between border-t px-5 py-3.5 text-sm font-medium">
                <span>MM Alam Rd, Block P, Gulberg 2</span>
                <span className="text-baby-blue-deep inline-flex items-center gap-1">
                  Open Directions
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>

          <Reveal className="bg-surface border-border rounded-3xl border p-6 sm:p-10">
            <p className="editorial-kicker text-brown-muted mb-2">
              Send a Note
            </p>
            <h2 className="font-display mb-2 text-3xl font-medium sm:text-4xl">
              Contact Form
            </h2>
            <p className="text-brown-muted mb-6 text-sm">
              Questions about private group tables, catering platters, or menu
              ingredients? Send us a message below.
            </p>
            <ContactForm mode="contact" />
          </Reveal>
        </div>
      </section>

      <section
        id="faq"
        className="bg-surface border-border border-t py-16 sm:py-24"
      >
        <div className="site-container max-w-4xl">
          <p className="editorial-kicker text-brown-muted mb-3">
            Helpful Details
          </p>
          <h2 className="font-display mb-8 text-4xl font-medium sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={faqItems} defaultOpenId={faqItems[0]?.id} />
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
