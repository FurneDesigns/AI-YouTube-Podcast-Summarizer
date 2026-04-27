/**
 * Prose
 *
 * Reading-friendly long-form typography wrapper. Sets max line-length,
 * generous leading, styles headings, lists and blockquotes consistently.
 *
 * Inputs: children.
 * Outputs: <div>.
 *
 * Dependencies: cn util.
 */
import { cn } from "@/lib/utils";

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-6xl px-4 pb-24",
        "[&_h2]:mt-14 [&_h2]:text-2xl [&_h2]:tracking-tight [&_h2]:font-medium md:[&_h2]:text-3xl",
        "[&_h2]:text-foreground",
        "[&_h3]:mt-10 [&_h3]:text-xl [&_h3]:tracking-tight [&_h3]:font-medium [&_h3]:text-foreground",
        "[&_p]:mt-5 [&_p]:text-[17px] [&_p]:leading-[1.75] [&_p]:text-foreground/80 md:[&_p]:text-[18px]",
        "[&_ul]:mt-5 [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:relative [&_li]:text-[17px] [&_li]:leading-[1.6] [&_li]:text-foreground/80",
        "[&_ul>li]:before:content-['◦'] [&_ul>li]:before:absolute [&_ul>li]:before:-left-5 [&_ul>li]:before:text-foreground/40",
        "[&_ol]:mt-5 [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:list-decimal [&_ol_li]:text-[17px] [&_ol_li]:leading-[1.6] [&_ol_li]:text-foreground/80 marker:text-foreground/40",
        "[&_blockquote]:mt-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[var(--acid)]/60 [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-foreground/85",
        "[&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-[var(--acid)]/60 hover:[&_a]:decoration-[var(--acid)]",
        "[&_code]:rounded [&_code]:bg-white/[0.05] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[14px] [&_code]:text-foreground/85",
        "[&_strong]:text-foreground [&_strong]:font-medium",
        className
      )}
    >
      {children}
    </div>
  );
}
