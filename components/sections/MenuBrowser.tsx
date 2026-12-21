"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import {
  MENU_PRICING_NOTE,
  menuCategories,
  menuItems,
  type MenuCategory,
} from "@/content/menu";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

type FilterValue = "All" | MenuCategory;

export function MenuBrowser({
  initialCategory,
}: {
  initialCategory: FilterValue;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [selectedCategory, setSelectedCategory] =
    useState<FilterValue>(initialCategory);
  const [query, setQuery] = useState("");
  const [badgeFilter, setBadgeFilter] = useState<"All" | "Highlights">("All");

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  function selectCategory(category: FilterValue) {
    setSelectedCategory(category);
    startTransition(() => {
      const target =
        category === "All"
          ? pathname
          : `${pathname}?category=${encodeURIComponent(category.toLowerCase())}`;
      router.replace(target, { scroll: false });
    });
  }

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesBadge = badgeFilter === "All" || Boolean(item.badge);
      const matchesSearch =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesBadge && matchesSearch;
    });
  }, [badgeFilter, query, selectedCategory]);

  const categories: readonly FilterValue[] = ["All", ...menuCategories];

  return (
    <div>
      <div className="bg-cream/95 border-border sticky top-[76px] z-20 -mx-4 border-y px-4 py-3.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-2xl lg:border lg:px-5">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          <nav
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCategory(category)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition-colors sm:text-sm",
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

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-[200px] flex-1 sm:w-56 sm:flex-none">
              <Search
                size={15}
                aria-hidden="true"
                className="text-brown-muted pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search menu items"
                placeholder="Search coffee, pizza, roll..."
                className="border-border bg-surface-elevated text-brown placeholder:text-brown-muted/70 focus:border-baby-blue-deep min-h-10 w-full rounded-full border py-1.5 pr-9 pl-9 text-sm focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-brown-muted hover:text-brown absolute top-1/2 right-2.5 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() =>
                setBadgeFilter((current) =>
                  current === "All" ? "Highlights" : "All",
                )
              }
              aria-pressed={badgeFilter === "Highlights"}
              className={cn(
                "min-h-10 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors",
                badgeFilter === "Highlights"
                  ? "border-baby-blue-deep bg-baby-blue text-brown"
                  : "border-border bg-surface text-brown-muted hover:text-brown",
              )}
            >
              House Favorites Only
            </button>
          </div>
        </div>
        <span className="sr-only" aria-live="polite">
          {isPending
            ? "Updating menu category"
            : `Showing ${filteredItems.length} menu items`}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-brown-muted">{MENU_PRICING_NOTE}</p>
        <p className="text-brown font-medium">
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "dish" : "dishes"} shown
        </p>
      </div>

      <AnimatePresence mode="popLayout">
        {filteredItems.length ? (
          <motion.div
            key={`${selectedCategory}-${badgeFilter}-${query}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item, index) => (
              <article
                key={item.id}
                className="group bg-surface-elevated border-border hover:border-baby-blue-deep flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-[var(--shadow-1)]"
              >
                <div className="bg-surface relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={index < 3}
                    loading={index < 3 ? undefined : "lazy"}
                    placeholder="blur"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
                        <h2 className="font-display mt-1 text-2xl font-medium tracking-[-0.015em]">
                          {item.name}
                        </h2>
                      </div>
                      <span className="bg-surface border-border shrink-0 rounded-full border px-3 py-1 text-sm font-semibold">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="text-brown-muted mt-3 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        ) : (
          <div className="bg-surface border-border mt-8 rounded-2xl border p-10 text-center">
            <p className="font-display text-2xl font-medium">
              No dishes matched &ldquo;{query}&rdquo;
            </p>
            <p className="text-brown-muted mt-2 text-sm">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setBadgeFilter("All");
                selectCategory("All");
              }}
              className="btn btn-primary mt-5"
            >
              Reset Menu Filters
            </button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
