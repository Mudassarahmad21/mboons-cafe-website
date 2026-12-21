"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { getLahoreOpenStatus } from "@/lib/hours";
import { cn } from "@/lib/cn";

export function OpenStatusBadge({
  openHour24 = 11,
  closeHour24 = 2,
  dark = false,
  showDetail = false,
}: {
  openHour24?: number;
  closeHour24?: number;
  dark?: boolean;
  showDetail?: boolean;
}) {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
    detail: string;
  } | null>(null);

  useEffect(() => {
    setStatus(getLahoreOpenStatus(openHour24, closeHour24));
    const interval = window.setInterval(() => {
      setStatus(getLahoreOpenStatus(openHour24, closeHour24));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [closeHour24, openHour24]);

  const displayLabel = status ? status.label : "Open Daily 11:00 AM–2:00 AM";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide",
        dark
          ? "border-border-dark bg-brown-deep/80 text-cream"
          : "border-border bg-surface text-brown",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full",
          status === null
            ? "bg-baby-blue"
            : status.isOpen
              ? "bg-emerald-500"
              : "bg-amber-500",
        )}
      />
      <Clock size={13} aria-hidden="true" className="opacity-75" />
      <span>{showDetail && status ? status.detail : displayLabel}</span>
    </span>
  );
}
