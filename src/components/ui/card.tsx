/**
 * Card primitive
 *
 * Glass surface with optional gradient border.
 *
 * Inputs: children + className.
 * Outputs: styled <div>.
 *
 * Dependencies: cn util.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { gradient?: boolean }
>(({ className, gradient = false, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "glass rounded-3xl",
      gradient && "gradient-border",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";
