/**
 * Markdown exporter
 *
 * Converts a StructuredSummary into a clean Markdown document.
 *
 * Input: StructuredSummary + video meta.
 * Output: Markdown string.
 */
import type { StructuredSummary, VideoMeta } from "@/types/summary";

export function summaryToMarkdown(
  summary: StructuredSummary,
  meta: VideoMeta
): string {
  const lines: string[] = [];
  lines.push(`# ${summary.title}`);
  lines.push("");
  lines.push(`> Source: https://www.youtube.com/watch?v=${meta.videoId}`);
  if (meta.channel) lines.push(`> Channel: ${meta.channel}`);
  lines.push("");
  lines.push(`## Short summary`);
  lines.push(summary.shortSummary);
  lines.push("");
  lines.push(`## Detailed summary`);
  lines.push(summary.detailedSummary);
  lines.push("");
  if (summary.keyTakeaways.length) {
    lines.push(`## Key takeaways`);
    summary.keyTakeaways.forEach((t) => lines.push(`- ${t}`));
    lines.push("");
  }
  if (summary.chapters.length) {
    lines.push(`## Chapters`);
    summary.chapters.forEach((c) =>
      lines.push(`- **${c.timestamp}** — *${c.title}* — ${c.summary}`)
    );
    lines.push("");
  }
  if (summary.importantQuotes.length) {
    lines.push(`## Quotes`);
    summary.importantQuotes.forEach((q) => {
      const who = q.speaker ? ` — ${q.speaker}` : "";
      lines.push(`> ${q.text}${who}`);
      lines.push("");
    });
  }
  if (summary.actionItems.length) {
    lines.push(`## Action items`);
    summary.actionItems.forEach((a) => lines.push(`- [ ] ${a}`));
    lines.push("");
  }
  if (summary.faq.length) {
    lines.push(`## FAQ`);
    summary.faq.forEach((f) => {
      lines.push(`**${f.question}**`);
      lines.push(f.answer);
      lines.push("");
    });
  }
  if (summary.topics.length) {
    lines.push(`---`);
    lines.push(`Topics: ${summary.topics.map((t) => `\`${t}\``).join(" ")}`);
  }
  return lines.join("\n");
}
