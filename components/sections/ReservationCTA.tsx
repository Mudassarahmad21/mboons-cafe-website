import { ArrowRight, MessageCircle } from "lucide-react";
import { cafe } from "@/content/cafe";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/Reveal";

export function ReservationCTA({
  eyebrow = "Table Requests",
  title = "Save a table on MM Alam Road.",
  description = "Open daily from 11:00 AM until 2:00 AM. Submit your preferred date, time, and party size online, and our Gulberg team will confirm your table directly.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="site-container py-14 sm:py-20">
      <Reveal className="bg-brown text-cream border-border-dark relative overflow-hidden rounded-[2rem] border px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
        <div
          aria-hidden="true"
          className="bg-baby-blue/12 pointer-events-none absolute -top-24 -right-24 size-80 rounded-full blur-3xl"
        />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_auto]">
          <div>
            <p className="editorial-kicker text-baby-blue mb-3">{eyebrow}</p>
            <h2 className="font-display max-w-2xl text-4xl leading-[1] font-medium tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="text-cream-muted mt-4 max-w-[56ch] text-base leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Button href="/reservations" variant="primary" className="px-7">
              Reserve a Table
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button
              href={cafe.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost-light"
              className="px-6"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
