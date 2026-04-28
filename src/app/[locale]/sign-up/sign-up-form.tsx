/**
 * SignUpForm (client)
 *
 * Calls signUpAction via useActionState. Mirrors SignInForm.
 */
"use client";

import { useActionState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthInput } from "@/components/auth/auth-input";
import { useT, useLocale } from "@/lib/i18n/provider";
import { signUpAction, type ActionResult } from "../sign-in/actions";

export function SignUpForm() {
  const t = useT();
  const locale = useLocale();
  const [state, action, pending] = useActionState<ActionResult | undefined, FormData>(
    signUpAction,
    undefined
  );

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <AuthInput
        label={t("auth.field.name")}
        type="text"
        name="name"
        autoComplete="name"
        required
        placeholder="Ada Lovelace"
      />
      <AuthInput
        label={t("auth.field.email")}
        type="email"
        name="email"
        autoComplete="email"
        required
        placeholder="ada@example.com"
      />
      <AuthInput
        label={t("auth.field.password")}
        type="password"
        name="password"
        autoComplete="new-password"
        required
        minLength={8}
        placeholder="At least 8 characters"
      />
      {state?.errorKey && (
        <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-100">
          {t(state.errorKey)}
        </p>
      )}
      <Button type="submit" variant="acid" size="md" className="w-full" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            …
          </>
        ) : (
          <>
            {t("auth.signup.cta")}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
