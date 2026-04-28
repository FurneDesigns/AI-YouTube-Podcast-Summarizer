/**
 * UpgradePlanButton (client)
 *
 * Opens the UpgradeModal (in `rate-limit` mode — the variant that
 * lists the three paid tiers with their per-tier "Upgrade" CTAs and
 * fires Stripe Checkout inline). Used on the dashboard plan card for
 * users on the Free plan, replacing the previous direct link to
 * `/pricing` so users can complete checkout without leaving the
 * workspace.
 *
 * Inputs: current usage snapshot (so the modal can show projected
 * limits per tier).
 * Outputs: <button> + <UpgradeModal>.
 *
 * Dependencies: ui Button, lucide-react, UpgradeModal.
 */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UpgradeModal } from "./upgrade-modal";
import { useT } from "@/lib/i18n/provider";

interface Props {
  usage: {
    usedSeconds: number;
    allowanceSeconds: number;
    plan: string;
  };
}

export function UpgradePlanButton({ usage }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        {t("dashboard.plan.cta.upgrade")}
      </Button>
      <UpgradeModal
        open={open}
        onClose={() => setOpen(false)}
        mode="rate-limit"
        usage={usage}
      />
    </>
  );
}
