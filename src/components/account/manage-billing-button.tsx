/**
 * ManageBillingButton (client)
 *
 * Posts to /api/stripe/customer-portal and redirects the user to the
 * Stripe-hosted billing portal. Used on the dashboard plan card for
 * paying users.
 *
 * Inputs: optional className.
 * Outputs: <button>.
 *
 * Dependencies: ui Button, lucide-react.
 */
"use client";

import { useState, useTransition } from "react";
import { CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ManageBillingButton() {
  const [, startTransition] = useTransition();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const open = () => {
    setError(null);
    setPending(true);
    startTransition(async () => {
      try {
        const res = await fetch("/api/stripe/customer-portal", {
          method: "POST",
        });
        const json = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !json.url) {
          setError(json.error ?? "Couldn't open billing portal.");
          return;
        }
        window.location.href = json.url;
      } catch {
        setError("Couldn't reach Stripe.");
      } finally {
        setPending(false);
      }
    });
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <Button variant="secondary" size="sm" onClick={open} disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Opening…
          </>
        ) : (
          <>
            <CreditCard className="h-3.5 w-3.5" />
            Manage billing
          </>
        )}
      </Button>
      {error && <span className="text-[11px] text-rose-300">{error}</span>}
    </div>
  );
}
