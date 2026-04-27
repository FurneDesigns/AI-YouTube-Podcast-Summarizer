/**
 * StartAttention (client)
 *
 * Wraps the inline summarizer section on the dashboard. Whenever the
 * user clicks any element that scrolls to `#start` (e.g. the "New
 * summary" / "Try your first summary" buttons), it temporarily flags
 * the gradient-border card inside as `data-attention="on"`, which
 * triggers a one-shot 2-second moving-gradient border animation, then
 * removes the flag so the design returns to the subtle default.
 *
 * Inputs: children (the SummarizerSection).
 * Outputs: <div ref={…}> wrapper.
 */
"use client";

import { useEffect, useRef } from "react";

const ATTENTION_DURATION_MS = 5200;

export function StartAttention({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function pulse() {
      const card = ref.current?.querySelector(".gradient-border");
      if (!card) return;
      // Remove + re-add to restart the CSS animation if pulse() is
      // called twice in quick succession.
      card.removeAttribute("data-attention");
      void (card as HTMLElement).offsetWidth; // force reflow
      card.setAttribute("data-attention", "on");
      window.setTimeout(() => {
        card.removeAttribute("data-attention");
      }, ATTENTION_DURATION_MS);
    }

    function onClick(e: MouseEvent) {
      const target = e.target;
      if (!(target instanceof Element)) return;
      // Match any anchor that points to the inline-summarizer section.
      const link = target.closest('a[href="#start"], a[href$="#start"]');
      if (!link) return;
      // Wait briefly so the smooth scroll has time to settle in view
      // before the border lights up.
      window.setTimeout(pulse, 220);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <div ref={ref}>{children}</div>;
}
