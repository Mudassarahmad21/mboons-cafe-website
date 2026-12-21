import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "surface" | "blue" | "dark" | "outline";

export function Badge({
  children,
  variant = "surface",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  const styles: Record<BadgeVariant, string> = {
    surface: "bg-surface text-brown border-border",
    blue: "bg-baby-blue/30 text-brown border-baby-blue-deep/40",
    dark: "bg-brown text-cream border-brown",
    outline: "bg-transparent text-brown-muted border-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
