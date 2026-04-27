/**
 * SectionDivider
 *
 * Small numbered eyebrow + dotted divider used between sections in long
 * pages.
 *
 * Inputs: number, label.
 * Outputs: <div>.
 */
export function SectionDivider({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="mt-16 mb-2 flex items-center gap-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
        {number} · {label}
      </span>
      <span className="h-px flex-1 bg-white/8" />
    </div>
  );
}
