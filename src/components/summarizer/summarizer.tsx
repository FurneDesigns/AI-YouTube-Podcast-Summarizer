/**
 * Summarizer
 *
 * Top-level interactive component combining:
 * - URL input form with validation
 * - Loading stages animation
 * - Error surface
 * - SummaryView (tabbed result)
 *
 * Inputs: optional initial URL.
 * Outputs: full summarizer experience.
 *
 * Dependencies: framer-motion, lucide-react, ui primitives, /api/summarize.
 */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
// react/no-set-state-in-effect-disclaimer:
// URL state can be either parent-controlled (sample chips) or local. We avoid
// the lint trap by exposing a controlled API: when `url`/`onUrlChange` are
// provided the parent owns the value; otherwise we keep it local.
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles, AlertCircle, PlaySquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadingStages, type Stage } from "./loading-stages";
import { SummaryView } from "./summary-view";
import { UpgradeModal } from "@/components/account/upgrade-modal";
import { AnonUpgradeModal } from "@/components/account/anon-upgrade-modal";
import { extractVideoId } from "@/lib/youtube/parse";
import { useT } from "@/lib/i18n/provider";
import {
  emitUsage,
  DEFAULT_ESTIMATED_SECONDS,
} from "@/lib/events/usage";
import type { SummarizeResponse, SummarizeSuccess } from "@/types/summary";

interface RateLimitUsage {
  usedSeconds: number;
  allowanceSeconds: number;
  plan: string;
  /** Duration of the video that tripped the limit (used by the modal
   *  to show "this 10-min video would put you 30s over"). */
  requestedSeconds?: number;
}

type Status = "idle" | "loading" | "success" | "error";

interface SummarizerProps {
  /** Optional controlled URL value (parent owns it). */
  url?: string;
  /** Optional controlled URL setter. */
  onUrlChange?: (next: string) => void;
  /** Initial URL when uncontrolled. */
  initialUrl?: string;
}

export function Summarizer({ url: urlProp, onUrlChange, initialUrl = "" }: SummarizerProps) {
  const t = useT();
  const router = useRouter();
  const [internalUrl, setInternalUrl] = useState(initialUrl);
  const isControlled = urlProp !== undefined;
  const url = isControlled ? urlProp : internalUrl;
  const setUrl = (next: string) => {
    if (isControlled) onUrlChange?.(next);
    else setInternalUrl(next);
  };
  const [status, setStatus] = useState<Status>("idle");
  const [stage, setStage] = useState<Stage>(0);
  const [data, setData] = useState<SummarizeSuccess | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [upgradeUsage, setUpgradeUsage] = useState<RateLimitUsage | null>(null);
  const [anonGate, setAnonGate] = useState<{
    kind: "duration" | "quota";
    requestedSeconds?: number;
    limitSeconds: number;
  } | null>(null);
  const stageTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const usageStartedRef = useRef(false);

  const stopStageTimers = () => {
    stageTimers.current.forEach(clearTimeout);
    stageTimers.current = [];
  };

  useEffect(() => () => {
    stopStageTimers();
    abortRef.current?.abort();
  }, []);

  const driveStages = useCallback(() => {
    stopStageTimers();
    setStage(0);
    stageTimers.current.push(setTimeout(() => setStage(1), 700));
    stageTimers.current.push(setTimeout(() => setStage(2), 2200));
    stageTimers.current.push(setTimeout(() => setStage(3), 9000));
  }, []);

  const submit = useCallback(
    async (override?: string) => {
      const value = (override ?? url).trim();
      if (!value) return;
      const id = extractVideoId(value);
      if (!id) {
        setError(t("error.invalid_url"));
        setStatus("error");
        return;
      }
      setError(null);
      setStatus("loading");
      driveStages();

      // Tell every UsageBar on the page that minutes are accruing now.
      emitUsage({ type: "start", estimatedSeconds: DEFAULT_ESTIMATED_SECONDS });
      usageStartedRef.current = true;

      abortRef.current?.abort();
      abortRef.current = new AbortController();

      try {
        const res = await fetch("/api/summarize", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ url: value }),
          signal: abortRef.current.signal,
        });
        // Pre-stream JSON error path (validation failures): the route
        // returns a regular JSON body instead of an NDJSON stream.
        const ctype = res.headers.get("content-type") ?? "";
        if (!ctype.startsWith("application/x-ndjson")) {
          const json = (await res.json()) as SummarizeResponse & {
            usage?: RateLimitUsage;
          };
          stopStageTimers();
          if (!json.ok) {
            if (usageStartedRef.current) {
              emitUsage({ type: "cancel" });
              usageStartedRef.current = false;
            }
            if (json.error === "RATE_LIMIT") {
              setUpgradeUsage(json.usage ?? null);
              setStatus("idle");
              return;
            }
            if (
              json.error === "ANON_QUOTA" ||
              json.error === "ANON_DURATION_LIMIT"
            ) {
              const al = (json as unknown as {
                anonLimit?: {
                  durationSeconds: number;
                  limitSeconds: number;
                  kind: "duration" | "quota";
                };
              }).anonLimit;
              setAnonGate({
                kind: al?.kind ?? (json.error === "ANON_QUOTA" ? "quota" : "duration"),
                requestedSeconds: al?.durationSeconds,
                limitSeconds: al?.limitSeconds ?? 45 * 60,
              });
              setStatus("idle");
              return;
            }
            setError(mapError(t, json.error));
            setStatus("error");
            return;
          }
        } else {
          // Streamed NDJSON: each line is one event.
          const reader = res.body!.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          let final:
            | (SummarizeResponse & {
                usage?: RateLimitUsage;
                anonLimit?: {
                  durationSeconds: number;
                  limitSeconds: number;
                  kind: "duration" | "quota";
                };
              })
            | null = null;
          let aborted = false;
          while (!aborted) {
            const { done, value: chunk } = await reader.read();
            if (done) break;
            buffer += decoder.decode(chunk, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";
            for (const line of lines) {
              if (!line.trim()) continue;
              let evt: {
                type: string;
                durationSeconds?: number;
                error?: SummarizeResponse extends { error: infer E } ? E : string;
                message?: string;
                usage?: RateLimitUsage;
                anonLimit?: {
                  durationSeconds: number;
                  limitSeconds: number;
                  kind: "duration" | "quota";
                };
                ok?: boolean;
                meta?: SummarizeSuccess["meta"];
                summary?: SummarizeSuccess["summary"];
                transcript?: string;
              };
              try {
                evt = JSON.parse(line);
              } catch {
                continue;
              }
              if (evt.type === "duration" && typeof evt.durationSeconds === "number") {
                emitUsage({
                  type: "calibrate",
                  actualSeconds: evt.durationSeconds,
                });
              } else if (evt.type === "result" && evt.meta && evt.summary) {
                final = {
                  ok: true,
                  meta: evt.meta,
                  summary: evt.summary,
                  transcript: evt.transcript ?? "",
                } as SummarizeSuccess;
              } else if (evt.type === "error") {
                final = {
                  ok: false,
                  error: (evt.error ?? "UNKNOWN") as never,
                  message: evt.message ?? "",
                  usage: evt.usage,
                  anonLimit: evt.anonLimit,
                } as SummarizeResponse & {
                  usage?: RateLimitUsage;
                  anonLimit?: {
                    durationSeconds: number;
                    limitSeconds: number;
                    kind: "duration" | "quota";
                  };
                };
                aborted = true;
                break;
              }
            }
          }
          stopStageTimers();
          if (!final || !final.ok) {
            if (usageStartedRef.current) {
              emitUsage({ type: "cancel" });
              usageStartedRef.current = false;
            }
            if (final && !final.ok) {
              if (final.error === "RATE_LIMIT") {
                setUpgradeUsage(final.usage ?? null);
                setStatus("idle");
                return;
              }
              if (
                final.error === "ANON_QUOTA" ||
                final.error === "ANON_DURATION_LIMIT"
              ) {
                const al = final.anonLimit;
                setAnonGate({
                  kind:
                    al?.kind ??
                    (final.error === "ANON_QUOTA" ? "quota" : "duration"),
                  requestedSeconds: al?.durationSeconds,
                  limitSeconds: al?.limitSeconds ?? 45 * 60,
                });
                setStatus("idle");
                return;
              }
              setError(mapError(t, final.error));
            } else {
              setError(t("error.generic"));
            }
            setStatus("error");
            return;
          }
          // Lock the live tick to the real video duration, then refresh the
          // server data so the bar lands on the canonical post-AI value.
          emitUsage({
            type: "finish",
            actualSeconds: final.meta.durationSeconds ?? 0,
          });
          usageStartedRef.current = false;
          setStage(3);
          setData(final);
          setStatus("success");
          setTimeout(() => router.refresh(), 1200);
          return;
        }
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
        if (usageStartedRef.current) {
          emitUsage({ type: "cancel" });
          usageStartedRef.current = false;
        }
        stopStageTimers();
        setError(t("error.generic"));
        setStatus("error");
      }
    },
    [url, driveStages, router, t]
  );

  const reset = () => {
    stopStageTimers();
    abortRef.current?.abort();
    setStatus("idle");
    setData(null);
    setError(null);
    setUrl("");
  };

  return (
    <div className="w-full">
      <UpgradeModal
        open={upgradeUsage !== null}
        usage={upgradeUsage ?? undefined}
        onClose={() => setUpgradeUsage(null)}
      />
      <AnonUpgradeModal
        open={anonGate !== null}
        kind={anonGate?.kind ?? "quota"}
        requestedSeconds={anonGate?.requestedSeconds}
        limitSeconds={anonGate?.limitSeconds}
        onClose={() => setAnonGate(null)}
      />
      <AnimatePresence mode="wait">
        {status !== "success" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Card
              gradient
              className="p-2 md:p-2 glow-brand"
              data-attention={status === "loading" ? "loading" : undefined}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
                className="flex flex-col items-stretch gap-2 md:flex-row md:items-center"
              >
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-black/40 px-4 py-3 ring-1 ring-white/5 focus-within:ring-white/15 transition">
                  <PlaySquare className="h-5 w-5 shrink-0 text-foreground/50" />
                  <input
                    type="url"
                    inputMode="url"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={t("hero.input.placeholder")}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onPaste={(e) => {
                      const pasted = e.clipboardData.getData("text").trim();
                      if (pasted) {
                        setUrl(pasted);
                        // give state a tick before submit
                        setTimeout(() => submit(pasted), 30);
                        e.preventDefault();
                      }
                    }}
                    disabled={status === "loading"}
                    className="w-full bg-transparent text-base text-foreground placeholder:text-foreground/40 outline-none disabled:opacity-60"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "loading" || !url.trim()}
                  className="shrink-0"
                >
                  {status === "loading" ? (
                    <>
                      <Sparkles className="h-4 w-4 animate-pulse" />
                      {t("loading.summarizing")}
                    </>
                  ) : (
                    <>
                      {t("hero.input.cta")}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </Card>

            {/* Error */}
            <AnimatePresence>
              {status === "error" && error && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" />
                  <span className="flex-1">{error}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setError(null);
                    }}
                    className="text-rose-200/70 hover:text-rose-100 text-xs"
                  >
                    {t("error.dismiss")}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Loading stages */}
            <AnimatePresence>
              {status === "loading" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5"
                >
                  <LoadingStages stage={stage} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {status === "success" && data && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SummaryView
              data={data}
              onRegenerate={() => submit(`https://www.youtube.com/watch?v=${data.meta.videoId}`)}
              onReset={reset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function mapError(t: (key: string) => string, code: string): string {
  switch (code) {
    case "INVALID_URL":
      return t("error.invalid_url");
    case "TRANSCRIPT_NOT_AVAILABLE":
      return t("error.no_transcript");
    case "AI_FAILURE":
      return t("error.ai_failure");
    case "EMAIL_NOT_VERIFIED":
      return t("error.email_not_verified");
    default:
      return t("error.generic");
  }
}
