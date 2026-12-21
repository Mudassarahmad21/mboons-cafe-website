"use client";

import Link from "next/link";
import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { cafe } from "@/content/cafe";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-brown-deep text-cream border-border-dark relative border-b px-4 py-2 text-xs">
      <div className="site-container flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-center sm:justify-start sm:text-left">
          <Sparkles
            size={13}
            aria-hidden="true"
            className="text-baby-blue hidden shrink-0 sm:inline-block"
          />
          <p className="text-cream-muted truncate">{cafe.announcement}</p>
          <Link
            href="/reservations"
            className="text-baby-blue hover:text-cream hidden shrink-0 font-medium underline underline-offset-4 transition-colors md:inline-block"
          >
            Request a table
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="text-cream-muted hover:text-cream flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
