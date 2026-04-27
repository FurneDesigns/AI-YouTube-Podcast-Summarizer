/**
 * ResendButton (client)
 *
 * Triggers the resendVerificationAction server action and surfaces
 * an inline confirmation. Used on /verify and the dashboard banner.
 */
"use client";

import { useTransition, useState } from "react";
import { Loader2, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resendVerificationAction } from "./actions";
import { useT } from "@/lib/i18n/provider";

export function ResendButton({
  size = "md",
  variant = "secondary",
}: {
  size?: "sm" | "md";
  variant?: "secondary" | "acid";
}) {
  const t = useT();
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);

  return (
    <Button
      variant={variant}
      size={size}
      disabled={pending || done}
      onClick={() =>
        startTransition(async () => {
          await resendVerificationAction();
          setDone(true);
          setTimeout(() => setDone(false), 4000);
        })
      }
    >
      {pending ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          {t("verify.resend.sending")}
        </>
      ) : done ? (
        <>
          <Check className="h-3.5 w-3.5" />
          {t("verify.resend.sent")}
        </>
      ) : (
        <>
          <Send className="h-3.5 w-3.5" />
          {t("verify.resend")}
        </>
      )}
    </Button>
  );
}
