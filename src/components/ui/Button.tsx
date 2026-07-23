"use client";

import type { ReactNode, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import Magnetic from "./Magnetic";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  /** When set on a link button, forces a download with this filename. */
  download?: string | boolean;
  magnetic?: boolean;
  children: ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan text-white font-semibold shadow-[0_0_32px_-8px_rgba(160,107,255,0.55)] hover:shadow-[0_0_44px_-6px_rgba(160,107,255,0.75)] hover:brightness-110",
  outline:
    "glass text-zinc-200 hover:border-white/25 hover:text-white hover:bg-white/[0.07]",
  ghost: "text-zinc-400 hover:text-white hover:bg-white/5",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  download,
  magnetic = true,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full transition-all duration-300 active:scale-[0.97]",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const inner = href ? (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download } : {})}
    >
      {children}
    </a>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );

  return magnetic ? <Magnetic>{inner}</Magnetic> : inner;
}
