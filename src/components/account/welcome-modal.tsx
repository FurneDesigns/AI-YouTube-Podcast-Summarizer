/**
 * WelcomeModal (client)
 *
 * Shown automatically on the dashboard right after signup
 * (URL ?welcome=1). Thanks the user and asks them to confirm their
 * email. Includes a resend-email action.
 *
 * Inputs: name, email.
 * Outputs: <div role="dialog">.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, resend action.
 */
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResendButton } from "@/app/verify/resend-button";

interface Props {
  name: string;
  email: string;
  /** When true, the modal opens immediately. */
  forceOpen?: boolean;
}

export function WelcomeModal({ name, email, forceOpen }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const fromQuery = params.get("welcome") === "1";
  const [open, setOpen] = useState(Boolean(forceOpen || fromQuery));

  // Close on ?welcome=1 → strip the param when dismissed.
  useEffect(() => {
    if (fromQuery && !open) {
      const sp = new URLSearchParams(params.toString());
      sp.delete("welcome");
      const qs = sp.toString();
      router.replace(`/dashboard${qs ? `?${qs}` : ""}`);
    }
  }, [fromQuery, open, params, router]);

  const firstName = name.split(" ")[0] || "there";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[var(--ink-0)]/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[var(--ink-1)] p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              aria-hidden
              className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  "linear-gradient(135deg, var(--brand-1), var(--brand-3))",
              }}
            />

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--acid)]/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--acid)]">
              <Sparkles className="h-3 w-3" />
              Welcome aboard
            </span>

            <h2 className="mt-4 text-balance text-3xl tracking-tight md:text-4xl">
              Thanks,{" "}
              <span className="display italic text-foreground/95">
                {firstName}
              </span>
              .
            </h2>

            <p className="mt-3 text-foreground/70">
              One last step. We just emailed{" "}
              <span className="text-foreground">{email}</span> with a magic
              link — click it to confirm your address and unlock your free
              two hours of summaries.
            </p>

            <div className="mt-5 rounded-2xl border border-white/8 bg-white/[0.025] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                Didn’t get it?
              </p>
              <p className="mt-2 text-sm text-foreground/70">
                Check spam, or have us resend the email. Links last 7 days.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <Button
                variant="ghost"
                size="md"
                onClick={() => setOpen(false)}
              >
                Got it
              </Button>
              <ResendButton variant="acid" />
              <span className="hidden sm:inline-flex items-center gap-2 text-sm text-foreground/50">
                <Mail className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
