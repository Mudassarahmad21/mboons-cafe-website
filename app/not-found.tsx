import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="site-container py-24 sm:py-36">
      <div className="bg-surface border-border max-w-2xl rounded-3xl border p-8 sm:p-12">
        <p className="editorial-kicker text-brown-muted mb-4">Error 404</p>
        <h1 className="font-display text-5xl font-medium tracking-[-0.03em] sm:text-7xl">
          This table isn&apos;t set.
        </h1>
        <p className="text-brown-muted mt-4 max-w-[44ch] text-base leading-relaxed">
          The page you requested could not be found. Head back to our homepage
          or browse the full MB&apos;OONs menu.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="dark">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Button>
          <Button href="/menu" variant="primary">
            Explore Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
