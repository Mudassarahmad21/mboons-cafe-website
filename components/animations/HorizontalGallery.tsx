"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { GalleryImage } from "@/content/gallery";
import { cn } from "@/lib/cn";

type HorizontalGalleryProps = {
  images: readonly GalleryImage[];
  title?: string;
  eyebrow?: string;
};

export function HorizontalGallery({
  images,
  title = "Around the table",
  eyebrow = "Visual Reel",
}: HorizontalGalleryProps) {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label={title}
      className="bg-brown-deep text-cream overflow-hidden py-16 sm:py-24"
    >
      <div className="site-container mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
        <div>
          <p className="editorial-kicker text-baby-blue mb-3">{eyebrow}</p>
          <h2 className="font-display text-4xl font-medium tracking-[-0.02em] sm:text-6xl">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={
              paused ? "Resume gallery motion" : "Pause gallery motion"
            }
            className="border-border-dark hover:border-baby-blue inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors"
          >
            {paused ? (
              <>
                <Play size={14} aria-hidden="true" />
                Resume
              </>
            ) : (
              <>
                <Pause size={14} aria-hidden="true" />
                Pause
              </>
            )}
          </button>
          <Link
            href="/gallery"
            className="btn btn-ghost-light min-h-10 px-5 py-2 text-sm"
          >
            Full Gallery
          </Link>
        </div>
      </div>

      {/* Continuous infinite marquee with hover/button pause and touch horizontal scroll */}
      <div className="marquee-pause relative overflow-x-auto sm:overflow-hidden">
        <div
          className={cn(
            "animate-marquee flex w-max gap-5 px-4 sm:gap-7 sm:px-6",
            paused && "[animation-play-state:paused]",
          )}
        >
          {[...images, ...images].map((item, idx) => {
            const isDuplicate = idx >= images.length;
            return (
              <figure
                key={`${item.id}-${idx}`}
                aria-hidden={isDuplicate}
                className="group relative w-[270px] shrink-0 sm:w-[340px] lg:w-[400px]"
              >
                <div className="bg-brown border-border-dark relative aspect-[4/3] overflow-hidden rounded-2xl border">
                  <Image
                    src={item.image}
                    alt={isDuplicate ? "" : item.alt}
                    fill
                    quality={70}
                    sizes="(max-width: 640px) 270px, (max-width: 1024px) 340px, 400px"
                    loading="lazy"
                    placeholder="blur"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
                  <span className="font-display text-xl font-medium">
                    {item.title}
                  </span>
                  <span className="text-baby-blue text-xs tracking-widest uppercase">
                    {item.category}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
