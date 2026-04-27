/**
 * ManageBillingButton (client)
 *
 * Opens the BillingModal (UpgradeModal in `manage` mode) instead of
 * redirecting straight to the Stripe Billing Portal. The modal lets
 * the user switch plan, schedule a period-end cancellation, resume a
 * pending cancel, and (optionally) jump to the Stripe portal for
 * payment-method edits.
 *
 * Inputs: usage snapshot + billingStatus snapshot (server-rendered).
 * Outputs: <button> + <UpgradeModal>.
 *
 * Dependencies: ui Button, lucide-react, UpgradeModal.
 */
"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UpgradeModal } from "./upgrade-modal";
import { useT } from "@/lib/i18n/provider";

interface Props {
  usage: {
    usedSeconds: number;
    allowanceSeconds: number;
    plan: string;
  };
  billingStatus?: {
    cancelAtPeriodEnd: boolean;
    cancelAt: number | null;
    currentPeriodEnd: number | null;
  } | null;
}

export function ManageBillingButton({ usage, billingStatus }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setOpen(true)}
      >
        <CreditCard className="h-3.5 w-3.5" />
        {t("billing.badge")}
      </Button>
      <UpgradeModal
        open={open}
        onClose={() => setOpen(false)}
        mode="manage"
        usage={usage}
        billingStatus={billingStatus}
      />
    </>
  );
}
