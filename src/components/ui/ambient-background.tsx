/**
 * Ambient animated background
 *
 * Gradient orbs + subtle noise overlay. Pure CSS animations for max perf.
 *
 * Inputs: none.
 * Outputs: absolutely-positioned decorative div.
 *
 * Dependencies: globals.css (orb, noise, animate-float).
 */
import { cn } from "@/lib/utils";

export function AmbientBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div
        className="orb animate-(--animate-float)"
        style={{
          top: "-10%",
          left: "-5%",
          width: 520,
          height: 520,
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.55), transparent 70%)",
        }}
      />
      <div
        className="orb animate-(--animate-float-slow)"
        style={{
          top: "10%",
          right: "-10%",
          width: 600,
          height: 600,
          background:
            "radial-gradient(closest-side, rgba(236,72,153,0.45), transparent 70%)",
          animationDelay: "-3s",
        }}
      />
      <div
        className="orb animate-(--animate-float)"
        style={{
          bottom: "-15%",
          left: "30%",
          width: 700,
          height: 700,
          background:
            "radial-gradient(closest-side, rgba(34,211,238,0.35), transparent 70%)",
          animationDelay: "-6s",
        }}
      />
      <div className="noise" />
    </div>
  );
}
