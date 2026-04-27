/**
 * AuthInput / AuthLabel
 *
 * Styled form field used by sign-in and sign-up forms.
 *
 * Inputs: standard input props + label.
 */
import { forwardRef } from "react";

export const AuthInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { label: string }
>(({ label, id, className, ...rest }, ref) => {
  const inputId = id ?? `f-${rest.name ?? Math.random().toString(36).slice(2, 8)}`;
  return (
    <label htmlFor={inputId} className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
        {label}
      </span>
      <input
        id={inputId}
        ref={ref}
        className={
          "mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition focus:border-[var(--acid)]/40 focus:bg-black/45 " +
          (className ?? "")
        }
        {...rest}
      />
    </label>
  );
});
AuthInput.displayName = "AuthInput";
