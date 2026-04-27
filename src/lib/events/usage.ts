/**
 * Usage live-tick event bus
 *
 * Tiny pub/sub built on `window.dispatchEvent` so the Summarizer can
 * tell every UsageBar on the page that minutes are accruing right now,
 * without touching React Context or a state library.
 *
 * Event lifecycle:
 *   - start     → fired when the user submits a URL (estimated duration)
 *   - calibrate → fired the moment the server reports the real video
 *                 duration (mid-flight, before the AI finishes). The bar
 *                 retargets so it never overshoots the real number.
 *   - finish    → fired when the API returns success (actualSeconds known)
 *   - cancel    → fired on error / abort (revert the live preview)
 *
 * Inputs: emitUsage / onUsage helpers.
 * Outputs: side effects on the global event bus.
 */
"use client";

export type UsageEvent =
  | { type: "start"; estimatedSeconds: number }
  | { type: "calibrate"; actualSeconds: number }
  | { type: "finish"; actualSeconds: number }
  | { type: "cancel" };

const EVENT_NAME = "scripty:usage";

export function emitUsage(payload: UsageEvent): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: payload }));
}

export function onUsage(handler: (payload: UsageEvent) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (e: Event) =>
    handler((e as CustomEvent<UsageEvent>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}

/** Reasonable default: assume the average video is around 30 minutes. */
export const DEFAULT_ESTIMATED_SECONDS = 30 * 60;
