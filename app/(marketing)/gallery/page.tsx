import type { Metadata } from "next";
import { galleryImages } from "@/content/gallery";
import { GalleryShowcase } from "@/components/sections/GalleryShowcase";
import { HorizontalGallery } from "@/components/animations/HorizontalGallery";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { TextReveal } from "@/components/animations/TextReveal";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse food photography, coffee bar pours, brick-oven pizza preparation, and dining room atmosphere at MB'OONs Gulberg 2, Lahore.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="site-container pt-12 pb-10 sm:pt-16 sm:pb-14">
        <TextReveal immediate>
          <p className="editorial-kicker text-brown-muted mb-4">
            Visual Journal
          </p>
          <h1 className="font-display text-5xl leading-[0.94] font-medium tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Food, coffee &amp; atmosphere.
          </h1>
          <p className="text-brown-muted mt-4 max-w-[58ch] text-base leading-relaxed sm:text-lg">
            A closer look at our dining tables on MM Alam Road, espresso pours,
            hand-stretched dough, and signature comfort plates. Click any image
            to view full-screen with keyboard navigation.
          </p>
        </TextReveal>
      </section>

      <section className="site-container pb-16 sm:pb-24">
        <GalleryShowcase images={galleryImages} />
      </section>

      <HorizontalGallery
        images={galleryImages}
        title="Continuous kitchen reel"
        eyebrow="In Motion"
      />

      <ReservationCTA />
    </>
  );
}
