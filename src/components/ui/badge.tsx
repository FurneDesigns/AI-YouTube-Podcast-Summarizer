/**
 * Badge primitive — small pill label.
 *
 * Variants: default (glass), brand (gradient).
 *
 * Inputs: children + variant.
 * Outputs: <span>.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "brand" | "soft";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-tight",
        variant === "default" && "glass text-foreground/80",
        variant === "brand" &&
          "text-white bg-[linear-gradient(110deg,var(--brand-1),var(--brand-3))] shadow-[0_4px_18px_-6px_rgba(236,72,153,0.6)]",
        variant === "soft" &&
          "bg-white/5 border border-white/10 text-foreground/70",
        className
      )}
      {...props}
    />
  );
}
