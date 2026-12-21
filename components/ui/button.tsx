import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "dark" | "ghost" | "ghost-light";

type SharedProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      variant = "primary",
      className,
      children,
      ...linkProps
    } = props;
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={cn("btn", `btn-${variant}`, className)}
          {...linkProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cn("btn", `btn-${variant}`, className)}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const { variant = "primary", className, children, ...buttonProps } = props;

  return (
    <button className={cn("btn", `btn-${variant}`, className)} {...buttonProps}>
      {children}
    </button>
  );
}
