/**
 * ProfileForm (client)
 *
 * Three sections in one client component, sharing transition state and
 * inline success/error feedback:
 *   - Account (name + email-locked notice)
 *   - Change password
 *   - Preferences (interface language)
 *   - Danger zone (delete account, with confirmation modal)
 *
 * Inputs: initial user (name, email, createdAt, emailVerifiedAt).
 * Outputs: <div>.
 */
"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthInput } from "@/components/auth/auth-input";
import { useT } from "@/lib/i18n/provider";
import { SUPPORTED_LOCALES, type Locale } from "@/lib/i18n/locales";
import { swapLocale } from "@/lib/i18n/path";
import {
  changePasswordAction,
  deleteAccountAction,
  updateLocaleAction,
  updateNameAction,
} from "./actions";

interface Props {
  initialName: string;
  email: string;
  createdAt: number;
  emailVerified: boolean;
  preferredLocale: Locale;
}

export function ProfileForm({
  initialName,
  email,
  createdAt,
  emailVerified,
  preferredLocale,
}: Props) {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();

  /* ------- Account section ------- */
  const [name, setName] = useState(initialName);
  const [namePending, startNameTransition] = useTransition();
  const [nameMessage, setNameMessage] = useState<{
    kind: "ok" | "error";
    text: string;
  } | null>(null);

  function submitName(e: React.FormEvent) {
    e.preventDefault();
    setNameMessage(null);
    startNameTransition(async () => {
      const res = await updateNameAction(name);
      if (res.errorKey) {
        setNameMessage({ kind: "error", text: t(res.errorKey) });
      } else {
        setNameMessage({ kind: "ok", text: t("profile.preferences.success") });
      }
    });
  }

  /* ------- Password section ------- */
  const [pwCurrent, setPwCurrent] = useState("");
  const [pwNew, setPwNew] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [pwPending, startPwTransition] = useTransition();
  const [pwMessage, setPwMessage] = useState<{
    kind: "ok" | "error";
    text: string;
  } | null>(null);

  function submitPassword(e: React.FormEvent) {
    e.preventDefault();
    setPwMessage(null);
    startPwTransition(async () => {
      const res = await changePasswordAction(pwCurrent, pwNew, pwConfirm);
      if (res.errorKey) {
        setPwMessage({ kind: "error", text: t(res.errorKey) });
      } else {
        setPwMessage({ kind: "ok", text: t("profile.password.success") });
        setPwCurrent("");
        setPwNew("");
        setPwConfirm("");
      }
    });
  }

  /* ------- Preferences section ------- */
  const [locale, setLocale] = useState<Locale>(preferredLocale);
  const [localePending, startLocaleTransition] = useTransition();

  function pickLocale(next: Locale) {
    if (next === locale) return;
    const target = swapLocale(pathname || "/", next);
    startLocaleTransition(async () => {
      const res = await updateLocaleAction(next);
      if (!res.ok) return;
      setLocale(next);
      router.push(target);
      router.refresh();
    });
  }

  /* ------- Danger zone ------- */
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePending, startDeleteTransition] = useTransition();

  function confirmDelete() {
    startDeleteTransition(async () => {
      await deleteAccountAction();
    });
  }

  return (
    <div className="space-y-6">
      {/* ------------------- Account ------------------- */}
      <Section
        number="01"
        title={t("profile.section.account")}
        subtitle={t("profile.section.account.subtitle")}
      >
        <form onSubmit={submitName} className="space-y-4">
          <AuthInput
            label={t("auth.field.name")}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("auth.field.email")}
            </p>
            <p className="mt-2 truncate rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-foreground/85">
              {email}
            </p>
            <p className="mt-1.5 text-xs text-foreground/45">
              {t("profile.account.email_locked")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
            <Stat
              label={t("profile.account.member_since")}
              value={new Date(createdAt).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            />
            <Stat
              label={t("profile.account.email_verified")}
              value={
                emailVerified
                  ? t("profile.account.email_verified_yes")
                  : t("profile.account.email_verified_no")
              }
              highlight={emailVerified}
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {nameMessage && <Feedback {...nameMessage} />}
            <Button type="submit" variant="acid" size="md" disabled={namePending}>
              {namePending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("action.saving")}
                </>
              ) : (
                t("action.save")
              )}
            </Button>
          </div>
        </form>
      </Section>

      {/* ------------------- Password ------------------- */}
      <Section
        number="02"
        title={t("profile.section.password")}
        subtitle={t("profile.section.password.subtitle")}
      >
        <form onSubmit={submitPassword} className="space-y-4">
          <AuthInput
            label={t("auth.field.password_current")}
            type="password"
            autoComplete="current-password"
            value={pwCurrent}
            onChange={(e) => setPwCurrent(e.target.value)}
            required
          />
          <div className="grid gap-4 md:grid-cols-2">
            <AuthInput
              label={t("auth.field.password_new")}
              type="password"
              autoComplete="new-password"
              value={pwNew}
              onChange={(e) => setPwNew(e.target.value)}
              minLength={8}
              required
            />
            <AuthInput
              label={t("auth.field.password_new_confirm")}
              type="password"
              autoComplete="new-password"
              value={pwConfirm}
              onChange={(e) => setPwConfirm(e.target.value)}
              minLength={8}
              required
            />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            {pwMessage && <Feedback {...pwMessage} />}
            <Button type="submit" variant="acid" size="md" disabled={pwPending}>
              {pwPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("action.saving")}
                </>
              ) : (
                t("profile.password.cta")
              )}
            </Button>
          </div>
        </form>
      </Section>

      {/* ------------------- Preferences ------------------- */}
      <Section
        number="03"
        title={t("profile.section.preferences")}
        subtitle={t("profile.section.preferences.subtitle")}
      >
        <div className="space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("language.preference")}
          </p>
          <div className="flex flex-wrap gap-2">
            {SUPPORTED_LOCALES.map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => pickLocale(code)}
                  disabled={localePending}
                  className={
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors " +
                    (active
                      ? "border-[var(--acid)]/40 bg-[var(--acid)]/15 text-[var(--acid)]"
                      : "border-white/10 bg-white/[0.03] text-foreground/75 hover:border-white/25 hover:text-foreground")
                  }
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55 w-5">
                    {code.toUpperCase()}
                  </span>
                  <span>{t(`language.${code}`)}</span>
                  {active && <Check className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-foreground/55">
            {t("language.preference.help")}
          </p>
        </div>
      </Section>

      {/* ------------------- Danger zone ------------------- */}
      <Section
        number="04"
        title={t("profile.section.danger")}
        subtitle={t("profile.section.danger.subtitle")}
        danger
      >
        <Button
          type="button"
          variant="danger"
          size="md"
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2 className="h-4 w-4" />
          {t("profile.danger.delete")}
        </Button>
      </Section>

      <AnimatePresence>
        {deleteOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setDeleteOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[var(--ink-0)]/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-rose-500/40 bg-[var(--ink-1)] p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
            >
              <button
                onClick={() => setDeleteOpen(false)}
                aria-label={t("action.close")}
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-rose-300">
                <Trash2 className="h-3 w-3" />
                {t("profile.section.danger")}
              </span>
              <h2 className="mt-3 text-2xl tracking-tight">
                {t("profile.danger.confirm.title")}
              </h2>
              <p className="mt-2 text-sm text-foreground/70">
                {t("profile.danger.confirm.body")}
              </p>
              <div className="mt-6 flex items-center justify-end gap-2">
                <Button
                  variant="ghost"
                  size="md"
                  onClick={() => setDeleteOpen(false)}
                >
                  {t("action.cancel")}
                </Button>
                <Button
                  variant="danger"
                  size="md"
                  onClick={confirmDelete}
                  disabled={deletePending}
                >
                  {deletePending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4" />
                      {t("profile.danger.confirm.cta")}
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({
  number,
  title,
  subtitle,
  danger,
  children,
}: {
  number: string;
  title: string;
  subtitle: string;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={
        "rounded-3xl border bg-white/[0.02] p-7 md:p-8 " +
        (danger ? "border-rose-500/30" : "border-white/8")
      }
    >
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          P · {number}
        </span>
        <span className="h-px flex-1 bg-white/8" />
      </div>
      <h2 className="mt-4 text-2xl tracking-tight md:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-foreground/65 md:text-base">
        {subtitle}
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
        {label}
      </p>
      <p
        className={
          "mt-1 text-sm " + (highlight ? "text-[var(--acid)]" : "text-foreground/85")
        }
      >
        {value}
      </p>
    </div>
  );
}

function Feedback({ kind, text }: { kind: "ok" | "error"; text: string }) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 text-xs " +
        (kind === "ok" ? "text-[var(--acid)]" : "text-rose-300")
      }
    >
      {kind === "ok" ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <X className="h-3.5 w-3.5" />
      )}
      {text}
    </span>
  );
}
