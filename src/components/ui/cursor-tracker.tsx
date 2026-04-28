/**
 * CursorTracker
 *
 * Sets CSS custom properties --mx / --my on every element with
 * `data-spotlight` so the `.spotlight` utility can render a radial
 * gradient that follows the cursor. Pure event listener, zero
 * re-renders.
 *
 * Performance notes (this file used to be a hot reflow source):
 *  - The previous version called `getBoundingClientRect()` on every
 *    matching element on every pointermove. That flushes layout each
 *    move and is the cause of the "Forced reflow" PageSpeed insight.
 *  - We now cache the targets list and their rects, refresh those on
 *    scroll/resize/DOM-mutation, and coalesce pointer updates into a
 *    single requestAnimationFrame so we never write style during the
 *    same frame the browser is computing layout.
 *  - Bails out early on coarse-pointer devices (touch) and on users
 *    who prefer reduced motion — no benefit, only cost.
 *
 * Inputs: none.
 * Outputs: side effect only.
 */
"use client";

import { useEffect } from "react";

export function CursorTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Skip on touch devices and on reduced-motion preferences — the
    // cursor spotlight isn't visible to either case anyway.
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduceMotion) return;

    type Cached = { el: HTMLElement; rect: DOMRect };
    let cache: Cached[] = [];

    function refresh() {
      const els = document.querySelectorAll<HTMLElement>("[data-spotlight]");
      cache = Array.from(els, (el) => ({ el, rect: el.getBoundingClientRect() }));
    }

    let lastX = 0;
    let lastY = 0;
    let scheduled = false;
    function flush() {
      scheduled = false;
      // All reads are pre-cached; this loop only WRITES style, so the
      // browser can batch it into the next paint without thrashing.
      for (const { el, rect } of cache) {
        if (
          lastX >= rect.left - 200 &&
          lastX <= rect.right + 200 &&
          lastY >= rect.top - 200 &&
          lastY <= rect.bottom + 200
        ) {
          el.style.setProperty("--mx", `${lastX - rect.left}px`);
          el.style.setProperty("--my", `${lastY - rect.top}px`);
        }
      }
    }

    function onMove(e: PointerEvent) {
      lastX = e.clientX;
      lastY = e.clientY;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(flush);
    }

    // Cached rects go stale on scroll / resize / layout change.
    const onResizeOrScroll = () => refresh();

    refresh();
    const mo = new MutationObserver(refresh);
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onResizeOrScroll, { passive: true });
    window.addEventListener("resize", onResizeOrScroll);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onResizeOrScroll);
      window.removeEventListener("resize", onResizeOrScroll);
      mo.disconnect();
    };
  }, []);
  return null;
}
