/**
 * CursorTracker
 *
 * Sets CSS custom properties --mx / --my on every element with `data-spotlight`
 * so the `.spotlight` utility can render a radial gradient that follows the
 * cursor. Pure event listener, zero re-renders.
 *
 * Inputs: none.
 * Outputs: side effect only.
 */
"use client";

import { useEffect } from "react";

export function CursorTracker() {
  useEffect(() => {
    function onMove(e: PointerEvent) {
      const targets = document.querySelectorAll<HTMLElement>("[data-spotlight]");
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (
          e.clientX >= rect.left - 200 &&
          e.clientX <= rect.right + 200 &&
          e.clientY >= rect.top - 200 &&
          e.clientY <= rect.bottom + 200
        ) {
          el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          el.style.setProperty("--my", `${e.clientY - rect.top}px`);
        }
      });
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
