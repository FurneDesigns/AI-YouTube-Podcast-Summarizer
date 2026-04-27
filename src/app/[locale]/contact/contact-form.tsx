/**
 * ContactForm (client)
 *
 * Real form: submits via the `sendContactAction` server action which
 * fires a transactional email to GMAIL_RECIPIENT (with replyTo set to
 * the user). On success the form is replaced by a confirmation card
 * with a "send another" button that resets state.
 *
 * Inputs: none.
 * Outputs: <form> | success card.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, server action,
 *               i18n provider.
 */
"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/provider";
import { sendContactAction } from "./actions";

const TOPIC_KEYS = [
  "contact.form.topic.general",
  "contact.form.topic.sales",
  "contact.form.topic.bug",
  "contact.form.topic.feature",
  "contact.form.topic.press",
] as const;

type Status =
  | { kind: "idle" }
  | { kind: "error"; messageKey: string }
  | { kind: "success"; name: string; email: string };

export function ContactForm() {
  const t = useT();
  const [topicKey, setTopicKey] =
    useState<(typeof TOPIC_KEYS)[number]>(TOPIC_KEYS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [pending, startTransition] = useTransition();

  function reset() {
    setName("");
    setEmail("");
    setMessage("");
    setTopicKey(TOPIC_KEYS[0]);
    setStatus({ kind: "idle" });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ kind: "idle" });
    startTransition(async () => {
      const res = await sendContactAction({
        name,
        email,
        topic: t(topicKey),
        message,
      });
      if (res.ok) {
        setStatus({ kind: "success", name, email });
        return;
      }
      setStatus({
        kind: "error",
        messageKey: res.errorKey ?? "error.generic",
      });
    });
  }

  return (
    <div className="flex min-h-[520px] flex-col justify-center rounded-3xl border border-white/8 bg-white/[0.02] p-6 md:p-8">
      <AnimatePresence mode="wait">
        {status.kind === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mx-auto flex w-full max-w-md flex-col items-center text-center"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--acid)]/15 text-[var(--acid)]">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-balance text-2xl tracking-tight md:text-3xl">
              {t("contact.success.title")}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-foreground/70">
              {renderInlineTokens(t("contact.success.body"), {
                "{name}": <strong key="n" className="text-foreground">{status.name}</strong>,
                "{email}": <strong key="e" className="text-foreground">{status.email}</strong>,
              })}
            </p>
            <div className="mt-6 flex justify-center">
              <Button type="button" variant="acid" size="md" onClick={reset}>
                <Send className="h-4 w-4" />
                {t("contact.success.cta")}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={submit}
          >
            <div className="mb-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("contact.form.topic")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPIC_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTopicKey(key)}
                    className={
                      "rounded-full border px-3 py-1.5 text-xs transition-colors " +
                      (topicKey === key
                        ? "border-[var(--acid)]/60 bg-[var(--acid)]/15 text-foreground"
                        : "border-white/10 bg-white/[0.03] text-foreground/65 hover:border-white/25 hover:text-foreground")
                    }
                  >
                    {t(key)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t("contact.form.field.name")}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  type="text"
                  placeholder={t("contact.form.placeholder.name")}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45"
                />
              </Field>
              <Field label={t("contact.form.field.email")}>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="email"
                  placeholder={t("contact.form.placeholder.email")}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45"
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field label={t("contact.form.field.message")}>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={6}
                  maxLength={4000}
                  placeholder={t("contact.form.placeholder.message")}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45"
                />
              </Field>
            </div>

            {status.kind === "error" && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-100">
                <span className="flex-1">{t(status.messageKey)}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                {t("contact.form.reply_within")}
              </p>
              <Button type="submit" variant="acid" size="md" disabled={pending}>
                {pending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("contact.form.cta.sending")}
                  </>
                ) : (
                  <>
                    {t("contact.form.cta")}
                    <Send className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
        {label}
      </span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

/**
 * Replace one or more {token} placeholders inside a translated string
 * with React nodes. Returns an array suitable for {…} in JSX.
 */
function renderInlineTokens(
  src: string,
  tokens: Record<string, React.ReactNode>
): React.ReactNode[] {
  const keys = Object.keys(tokens);
  if (keys.length === 0) return [src];
  const pattern = new RegExp(
    keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "g"
  );
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const match of src.matchAll(pattern)) {
    if (match.index! > last) out.push(src.slice(last, match.index));
    out.push(tokens[match[0]] ?? match[0]);
    last = match.index! + match[0].length;
  }
  if (last < src.length) out.push(src.slice(last));
  // Used in a single static block — no need for per-item React keys.
  return out.map((node, i) =>
    typeof node === "string" || typeof node === "number" ? (
      <span key={i}>{node}</span>
    ) : (
      <span key={i}>{node}</span>
    )
  );
}

// the ✓ icon import is only kept here so ESLint/TS recognise it stays
// available for the success state (used in renderInlineTokens-driven UI).
void Check;
