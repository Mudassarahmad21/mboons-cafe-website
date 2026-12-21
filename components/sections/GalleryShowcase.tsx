"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import {
  galleryCategories,
  type GalleryCategory,
  type GalleryImage,
} from "@/content/gallery";
import { getGsap, prefersReducedMotion } from "@/lib/animations";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function GalleryShowcase({
  images,
}: {
  images: readonly GalleryImage[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredImages = useMemo(
    () =>
      selectedCategory === "All"
        ? images
        : images.filter((img) => img.category === selectedCategory),
    [images, selectedCategory],
  );

  const activeImage = filteredImages[activeIndex] ?? filteredImages[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-gallery-card]");
      if (!items.length) return;
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [selectedCategory]);

  function openImage(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function moveImage(direction: -1 | 1) {
    if (!filteredImages.length) return;
    setActiveIndex(
      (index) =>
        (index + direction + filteredImages.length) % filteredImages.length,
    );
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Gallery categories" className="flex flex-wrap gap-2">
          {galleryCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm",
                  isActive
                    ? "border-brown bg-brown text-cream"
                    : "border-border bg-surface text-brown hover:border-brown-muted",
                )}
              >
                {category}
              </button>
            );
          })}
        </nav>
        <p className="text-brown-muted text-xs font-medium tracking-wider uppercase">
          {filteredImages.length} photographs · Click any frame to inspect
        </p>
      </div>

      <div ref={gridRef} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filteredImages.map((image, index) => (
          <figure
            key={image.id}
            data-gallery-card
            className="mb-5 break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => openImage(index)}
              aria-label={`Open ${image.title}: ${image.alt}`}
              className="group bg-surface-elevated border-border hover:border-baby-blue-deep relative block w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:shadow-[var(--shadow-1)]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={image.image}
                  alt={image.alt}
                  placeholder="blur"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading={index < 4 ? "eager" : "lazy"}
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="bg-brown-deep/80 text-cream absolute top-3 right-3 flex size-9 items-center justify-center rounded-full opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand size={15} />
                </span>
              </div>
              <figcaption className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-medium">
                    {image.title}
                  </span>
                  <span className="text-brown-muted text-[11px] font-semibold tracking-[0.14em] uppercase">
                    {image.category}
                  </span>
                </div>
                <p className="text-brown-muted mt-1.5 text-xs leading-relaxed sm:text-sm">
                  {image.caption}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={activeImage ? activeImage.title : "Gallery image"}
        className="border-border bg-cream text-brown backdrop:bg-brown-deep/80 m-auto max-h-[94vh] w-[min(95vw,1080px)] rounded-3xl border p-4 shadow-[var(--shadow-2)] backdrop:backdrop-blur-sm sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
          if (event.key === "ArrowRight") moveImage(1);
          if (event.key === "ArrowLeft") moveImage(-1);
        }}
      >
        {activeImage ? (
          <div className="grid gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-brown-muted text-xs font-semibold tracking-[0.16em] uppercase">
                  {activeImage.category} · {activeIndex + 1} /{" "}
                  {filteredImages.length}
                </p>
                <h2 className="font-display mt-1 text-2xl font-medium sm:text-3xl">
                  {activeImage.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close lightbox"
                className="border-border hover:border-brown flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="bg-surface border-border relative flex max-h-[68vh] items-center justify-center overflow-hidden rounded-2xl border">
              <Image
                src={activeImage.image}
                alt={activeImage.alt}
                placeholder="blur"
                sizes="(max-width: 768px) 92vw, 1024px"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-brown-muted max-w-[60ch] text-sm">
                {activeImage.caption}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => moveImage(-1)}
                  className="min-h-10 px-4 py-2 text-sm"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => moveImage(1)}
                  className="min-h-10 px-4 py-2 text-sm"
                >
                  Next
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
