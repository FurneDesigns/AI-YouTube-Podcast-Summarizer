/**
 * SignInForm (client)
 *
 * Calls the signInAction server action via useActionState. Surfaces
 * server-returned error keys via t().
 *
 * Inputs: none.
 * Outputs: <form>.
 */
"use client";

import { useActionState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthInput } from "@/components/auth/auth-input";
import { useT } from "@/lib/i18n/provider";
import { signInAction, type ActionResult } from "./actions";

export function SignInForm() {
  const t = useT();
  const [state, action, pending] = useActionState<ActionResult | undefined, FormData>(
    signInAction,
    undefined
  );

  return (
    <form action={action} className="space-y-4">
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
        autoComplete="current-password"
        required
        placeholder="••••••••"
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
            {t("auth.signin.cta")}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
