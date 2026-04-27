/**
 * ContactForm
 *
 * Client form. Falls back to a `mailto:` link when there’s no submit
 * endpoint configured — works without any backend wiring while still
 * looking like a real form.
 *
 * Inputs: none.
 * Outputs: <form>.
 *
 * Dependencies: framer-motion, lucide-react, ui Button.
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const TOPICS = [
  "General",
  "Sales / pricing",
  "Bug report",
  "Feature request",
  "Press",
];

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] ${name || "Contact"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:hello@scripty.app?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 md:p-8"
    >
      <div className="mb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          Topic
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTopic(tp)}
              className={
                "rounded-full border px-3 py-1.5 text-xs transition-colors " +
                (topic === tp
                  ? "border-[var(--acid)]/60 bg-[var(--acid)]/15 text-foreground"
                  : "border-white/10 bg-white/[0.03] text-foreground/65 hover:border-white/25 hover:text-foreground")
              }
            >
              {tp}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            type="text"
            placeholder="Ada Lovelace"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45"
          />
        </Field>
        <Field label="Email">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="ada@example.com"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45"
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Message">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={6}
            placeholder="Tell us what you’re building, what broke, or what you wish Scripty could do…"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45"
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
          ◦ We reply within 24 hours
        </p>
        <Button type="submit" variant="acid" size="md">
          {sent ? (
            <>
              <Check className="h-4 w-4" />
              Mail draft opened
            </>
          ) : (
            <>
              Send message
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>

      {sent && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-xs text-foreground/55"
        >
          Your default mail client should have opened — if not, send to{" "}
          <a
            href="mailto:hello@scripty.app"
            className="underline decoration-[var(--acid)]/60 underline-offset-4"
          >
            hello@scripty.app
          </a>{" "}
          directly.
        </motion.p>
      )}
    </form>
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
