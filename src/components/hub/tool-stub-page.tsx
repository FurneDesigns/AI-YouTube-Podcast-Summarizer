/**
 * ToolStubPage — shared layout for the 9 not-yet-functional tools.
 *
 * Editorial hero with the tool's icon, accent gradient, name and
 * tagline; longer description; "coming soon" badge; waitlist email
 * field; sample preview; and a "browse other tools" footer that
 * cross-links to the hub.
 *
 * Inputs: slug.
 * Outputs: <main>.
 *
 * Dependencies: framer-motion, lucide-react, ui primitives, registry,
 *               PageShell-style nav + footer + sidebar.
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock3, Sparkles } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useT, useLocale } from "@/lib/i18n/provider";
import { getToolBySlug, TOOLS } from "@/lib/tools/registry";
import { cn } from "@/lib/utils";

interface Props {
  slug: string;
}

export function ToolStubBody({ slug }: Props) {
  const t = useT();
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tool = getToolBySlug(slug);
  if (!tool) return null;
  const Icon = tool.icon;
  const isLive = tool.status === "live";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    setError(null);
    setPending(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, toolSlug: slug, locale }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        setError(data?.error ?? "ERROR");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("NETWORK");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative px-4 pt-16 pb-14 md:pt-24">
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 -top-10 mx-auto h-[400px] max-w-6xl rounded-[48px] bg-gradient-to-br opacity-25 blur-3xl",
            tool.accent
          )}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 flex items-center gap-3">
            <Badge variant="soft">
              <Sparkles className="h-3 w-3 text-[var(--acid)]" />
              {t("hub.eyebrow")}
            </Badge>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
              /ai-tools/{tool.slug}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em]">
              {isLive ? (
                <>
                  <Check className="h-3 w-3 text-[var(--acid)]" />
                  <span className="text-[var(--acid)]">
                    {t("tool.status.live")}
                  </span>
                </>
              ) : (
                <>
                  <Clock3 className="h-3 w-3 text-amber-200" />
                  <span className="text-amber-200">{t("tool.status.stub")}</span>
                </>
              )}
            </span>
          </div>

          <div className="flex items-start gap-5">
            <span
              className={cn(
                "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-foreground"
              )}
            >
              <Icon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h1 className="text-balance text-[40px] leading-[1.04] tracking-tight md:text-[64px] font-medium">
                {t(tool.nameKey).split(" ").slice(0, -1).join(" ")}{" "}
                <span className="display italic text-foreground/95">
                  {t(tool.nameKey).split(" ").slice(-1)}
                </span>
                .
              </h1>
              <p className="mt-3 text-lg text-foreground/65">
                {t(tool.taglineKey)}
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-3xl text-foreground/75">
            {t(tool.descriptionKey)}
          </p>

          {/* Waitlist / CTA */}
          {!isLive ? (
            <div className="mt-10 max-w-2xl rounded-3xl border border-white/8 bg-white/[0.025] p-6 md:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("tool.stub.heading")}
              </p>
              <p className="mt-3 text-foreground/75">{t("tool.stub.body")}</p>
              <form
                onSubmit={handleSubmit}
                className="mt-5 flex flex-col gap-2 sm:flex-row"
              >
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("tool.stub.placeholder")}
                  disabled={submitted || pending}
                  className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45 disabled:opacity-60"
                />
                <Button
                  type="submit"
                  variant="acid"
                  size="md"
                  disabled={submitted || pending}
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" />
                      {t("tool.stub.success")}
                    </>
                  ) : pending ? (
                    <>{t("tool.stub.sending")}</>
                  ) : (
                    <>
                      {t("tool.stub.cta")}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
              {error && (
                <p className="mt-3 text-xs text-amber-300">
                  {t("tool.stub.error")}
                </p>
              )}
            </div>
          ) : (
            <div className="mt-10">
              <Link href={`/ai-tools/${tool.slug}`}>
                <Button variant="acid" size="lg">
                  <Sparkles className="h-4 w-4" />
                  Open the tool
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Cross-link to other tools */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("hub.tools_label")}
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((x) => x.slug !== slug)
              .slice(0, 6)
              .map((other, i) => {
                const OtherIcon = other.icon;
                return (
                  <motion.div
                    key={other.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                  >
                    <Link
                      href={`/ai-tools/${other.slug}`}
                      className="spotlight group flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.025] p-4 transition-colors hover:border-white/20"
                      data-spotlight
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-foreground/75 group-hover:text-foreground">
                        <OtherIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-foreground">
                          {t(other.nameKey)}
                        </p>
                        <p className="truncate text-xs text-foreground/55">
                          {t(other.taglineKey)}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-foreground/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>
    </>
  );
}
