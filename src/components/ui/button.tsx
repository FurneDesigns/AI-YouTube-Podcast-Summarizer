/**
 * Button primitive
 *
 * Variants: primary (gradient), secondary (glass), ghost, outline.
 * Sizes: sm, md, lg.
 *
 * Inputs: standard <button> props + variant + size.
 * Outputs: styled button element.
 *
 * Dependencies: class-variance-authority, cn util.
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 font-medium tracking-tight whitespace-nowrap rounded-full focus-ring disabled:opacity-50 disabled:cursor-not-allowed select-none transition-[transform,box-shadow,background] duration-200 active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "text-white shadow-[0_8px_30px_-8px_rgba(168,85,247,0.6)] bg-[linear-gradient(110deg,var(--brand-1),var(--brand-2)_45%,var(--brand-3)_85%)] bg-[length:200%_100%] hover:bg-[position:100%_0] hover:shadow-[0_12px_40px_-8px_rgba(236,72,153,0.7)]",
        acid:
          "text-[color:var(--ink-0)] bg-[var(--acid)] shadow-[0_8px_30px_-8px_rgba(214,255,55,0.55)] hover:brightness-105",
        secondary:
          "text-foreground glass-strong hover:bg-white/10",
        ghost:
          "text-foreground/80 hover:text-foreground hover:bg-white/5",
        outline:
          "text-foreground border border-white/15 hover:border-white/30 hover:bg-white/5",
        danger:
          "text-white bg-[linear-gradient(110deg,var(--danger),#9f1239)] hover:opacity-95",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-[15px]",
        lg: "h-13 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
