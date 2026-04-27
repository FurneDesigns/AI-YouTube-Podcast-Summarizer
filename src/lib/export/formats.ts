/**
 * Summary exporters
 *
 * Converts a SummarizeSuccess payload into a downloadable artifact in
 * one of four formats:
 *   - markdown (.md)   — editorial Markdown with full transcript
 *   - text     (.txt)  — plain-text, no formatting
 *   - json     (.json) — full structured data
 *   - html     (.html) — standalone styled HTML page
 *
 * Inputs: StructuredSummary + VideoMeta (+ transcript).
 * Outputs: { content, mime, extension }.
 */
import {
  normalizeSummary,
  type StructuredSummary,
  type VideoMeta,
} from "@/types/summary";

export type ExportFormat = "markdown" | "text" | "json" | "html";

/** Tab IDs that map onto a SummaryView section. Used by `exportSection`
 *  so the Download menu can offer "just this section" exports. */
export type SectionId =
  | "summary"
  | "takeaways"
  | "chapters"
  | "quotes"
  | "actions"
  | "faq"
  | "transcript"
  | "subtitles";

/** Two of these don't make sense as plain MD/TXT exports. The
 *  download menu maps them to the subtitle pipeline instead. */
export type SectionFormat = "markdown" | "text";

export interface ExportArtifact {
  content: string;
  mime: string;
  extension: string;
}

interface SummaryBundle {
  summary: StructuredSummary;
  meta: VideoMeta;
  transcript: string;
}

export function exportSummary(
  fmt: ExportFormat,
  bundle: SummaryBundle
): ExportArtifact {
  // Normalize once at the boundary so older saved summaries (missing
  // the newer fields like timeline / keyConcepts / etc.) don't crash
  // any of the format-specific writers.
  bundle = { ...bundle, summary: normalizeSummary(bundle.summary) };
  switch (fmt) {
    case "markdown":
      return {
        content: toMarkdown(bundle),
        mime: "text/markdown;charset=utf-8",
        extension: "md",
      };
    case "text":
      return {
        content: toPlainText(bundle),
        mime: "text/plain;charset=utf-8",
        extension: "txt",
      };
    case "json":
      return {
        content: toJson(bundle),
        mime: "application/json;charset=utf-8",
        extension: "json",
      };
    case "html":
      return {
        content: toHtml(bundle),
        mime: "text/html;charset=utf-8",
        extension: "html",
      };
  }
}

/**
 * Per-section export. Lets the Download menu offer "just this section"
 * downloads (Summary tab → just the editorial report, Chapters tab →
 * just the timestamped chapters, etc). Always emits markdown or
 * plain text — formats that don't map onto a single section (json,
 * html) stay on the "Everything" path.
 */
export function exportSection(
  section: SectionId,
  fmt: SectionFormat,
  bundle: SummaryBundle
): ExportArtifact {
  const summary = normalizeSummary(bundle.summary);
  const md = sectionToMarkdown(section, { ...bundle, summary });
  if (fmt === "markdown") {
    return {
      content: md,
      mime: "text/markdown;charset=utf-8",
      extension: "md",
    };
  }
  // Plain text: strip the small set of markdown the section writers
  // emit (headings, bold, bullets, blockquotes). Tables turn into
  // tab-separated lines.
  return {
    content: stripMarkdown(md),
    mime: "text/plain;charset=utf-8",
    extension: "txt",
  };
}

function sectionToMarkdown(
  section: SectionId,
  { summary, meta, transcript }: SummaryBundle
): string {
  const lines: string[] = [];
  switch (section) {
    case "summary": {
      lines.push(`# ${summary.title}`);
      lines.push("");
      lines.push(`> ${summary.shortSummary}`);
      lines.push("");
      if (summary.professionalSummary) {
        lines.push(`## Professional summary`);
        lines.push(summary.professionalSummary);
        lines.push("");
      } else if (summary.detailedSummary) {
        lines.push(`## Detailed summary`);
        lines.push(summary.detailedSummary);
        lines.push("");
      }
      if (summary.timeline.length) {
        lines.push(`## Timeline of highlights`);
        lines.push(`| Approx. time | Key event | Details |`);
        lines.push(`| --- | --- | --- |`);
        summary.timeline.forEach((row) =>
          lines.push(
            `| ${row.timestamp} | ${row.event} | ${row.details.replace(/\|/g, "\\|")} |`
          )
        );
        lines.push("");
      }
      if (summary.keyConcepts.length) {
        lines.push(`## Key points & core concepts`);
        summary.keyConcepts.forEach((g) => {
          lines.push(`### ${g.topic}`);
          g.points.forEach((p) => lines.push(`- ${p}`));
          lines.push("");
        });
      }
      if (summary.definitions.length) {
        lines.push(`## Definitions & acronyms`);
        lines.push(`| Term | Definition |`);
        lines.push(`| --- | --- |`);
        summary.definitions.forEach((d) =>
          lines.push(
            `| **${d.term}** | ${d.definition.replace(/\|/g, "\\|")} |`
          )
        );
        lines.push("");
      }
      if (summary.conclusions.length) {
        lines.push(`## Conclusions & reflections`);
        summary.conclusions.forEach((c, i) => lines.push(`${i + 1}. ${c}`));
        lines.push("");
      }
      const tags = summary.keywords.length ? summary.keywords : summary.topics;
      if (tags.length) {
        lines.push(`## Keywords`);
        lines.push(tags.map((k) => `\`${k}\``).join(" "));
      }
      break;
    }
    case "takeaways":
      lines.push(`# ${summary.title} — Key takeaways`);
      lines.push("");
      summary.keyTakeaways.forEach((k, i) => lines.push(`${i + 1}. ${k}`));
      break;
    case "chapters":
      lines.push(`# ${summary.title} — Chapters`);
      lines.push("");
      summary.chapters.forEach((c) =>
        lines.push(`- **${c.timestamp}** — *${c.title}* — ${c.summary}`)
      );
      break;
    case "quotes":
      lines.push(`# ${summary.title} — Quotes`);
      lines.push("");
      summary.importantQuotes.forEach((q) => {
        const who = q.speaker ? ` — ${q.speaker}` : "";
        lines.push(`> ${q.text}${who}`);
        lines.push("");
      });
      break;
    case "actions":
      lines.push(`# ${summary.title} — Action items`);
      lines.push("");
      summary.actionItems.forEach((a) => lines.push(`- [ ] ${a}`));
      break;
    case "faq":
      lines.push(`# ${summary.title} — FAQ`);
      lines.push("");
      summary.faq.forEach((f) => {
        lines.push(`**${f.question}**`);
        lines.push("");
        lines.push(f.answer);
        lines.push("");
      });
      break;
    case "transcript":
      lines.push(`# ${summary.title} — Transcript`);
      lines.push("");
      if (meta.title) lines.push(`> Original title: ${meta.title}`);
      lines.push(`> Source: https://www.youtube.com/watch?v=${meta.videoId}`);
      lines.push("");
      lines.push(transcript);
      break;
    case "subtitles":
      // Handled by the subtitles pipeline in the Download menu —
      // included here only to keep the switch exhaustive.
      lines.push(`# ${summary.title} — Subtitles`);
      lines.push("");
      lines.push(transcript);
      break;
  }
  return lines.join("\n");
}

/** Lightweight markdown → text. Good enough for the section files we
 *  emit (headings, bold, bullets, blockquotes, simple tables). Not a
 *  general-purpose stripper. */
function stripMarkdown(md: string): string {
  return md
    .replace(/^#+\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^[-*]\s+/gm, "• ")
    .replace(/^>\s?/gm, "")
    .replace(/^\|\s*/gm, "")
    .replace(/\s*\|\s*/g, "  ")
    .replace(/^---+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/* ---------- Markdown ---------- */

function toMarkdown({ summary, meta, transcript }: SummaryBundle): string {
  const lines: string[] = [];
  lines.push(`# ${summary.title}`);
  lines.push("");
  lines.push(`> Source: https://www.youtube.com/watch?v=${meta.videoId}`);
  if (meta.channel) lines.push(`> Channel: ${meta.channel}`);
  if (meta.title) lines.push(`> Original title: ${meta.title}`);
  lines.push("");

  lines.push(`## Short summary`);
  lines.push(summary.shortSummary);
  lines.push("");

  if (summary.professionalSummary) {
    lines.push(`## Professional summary`);
    lines.push(summary.professionalSummary);
    lines.push("");
  } else if (summary.detailedSummary) {
    lines.push(`## Detailed summary`);
    lines.push(summary.detailedSummary);
    lines.push("");
  }

  if (summary.timeline.length) {
    lines.push(`## Timeline of highlights`);
    lines.push("");
    lines.push(`| Approx. time | Key event | Details |`);
    lines.push(`| --- | --- | --- |`);
    summary.timeline.forEach((row) =>
      lines.push(
        `| ${row.timestamp} | ${row.event} | ${row.details.replace(/\|/g, "\\|")} |`
      )
    );
    lines.push("");
  }

  if (summary.keyConcepts.length) {
    lines.push(`## Key points & core concepts`);
    summary.keyConcepts.forEach((group) => {
      lines.push(`### ${group.topic}`);
      group.points.forEach((p) => lines.push(`- ${p}`));
      lines.push("");
    });
  } else if (summary.keyTakeaways.length) {
    lines.push(`## Key takeaways`);
    summary.keyTakeaways.forEach((t) => lines.push(`- ${t}`));
    lines.push("");
  }

  if (summary.definitions.length) {
    lines.push(`## Definitions & acronyms`);
    lines.push("");
    lines.push(`| Term | Definition |`);
    lines.push(`| --- | --- |`);
    summary.definitions.forEach((d) =>
      lines.push(
        `| **${d.term}** | ${d.definition.replace(/\|/g, "\\|")} |`
      )
    );
    lines.push("");
  }

  if (summary.conclusions.length) {
    lines.push(`## Conclusions & reflections`);
    summary.conclusions.forEach((c, i) => lines.push(`${i + 1}. ${c}`));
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
      lines.push("");
      lines.push(f.answer);
      lines.push("");
    });
  }
  if (summary.keywords.length || summary.topics.length) {
    lines.push(`---`);
    const tags = summary.keywords.length ? summary.keywords : summary.topics;
    lines.push(`Keywords: ${tags.map((t) => `\`${t}\``).join(" ")}`);
    lines.push("");
  }

  if (transcript) {
    lines.push(`---`);
    lines.push(`## Transcript`);
    lines.push("");
    lines.push(transcript);
    lines.push("");
  }

  return lines.join("\n");
}

/* ---------- Plain text ---------- */

function toPlainText({ summary, meta, transcript }: SummaryBundle): string {
  const parts: string[] = [];
  const rule = "=".repeat(60);
  parts.push(summary.title);
  parts.push(rule);
  parts.push(`Source: https://www.youtube.com/watch?v=${meta.videoId}`);
  if (meta.title) parts.push(`Original title: ${meta.title}`);
  parts.push("");

  parts.push("SHORT SUMMARY");
  parts.push("-".repeat(60));
  parts.push(summary.shortSummary);
  parts.push("");
  parts.push("DETAILED SUMMARY");
  parts.push("-".repeat(60));
  parts.push(summary.detailedSummary);
  parts.push("");

  if (summary.keyTakeaways.length) {
    parts.push("KEY TAKEAWAYS");
    parts.push("-".repeat(60));
    summary.keyTakeaways.forEach((t, i) => parts.push(`${i + 1}. ${t}`));
    parts.push("");
  }
  if (summary.chapters.length) {
    parts.push("CHAPTERS");
    parts.push("-".repeat(60));
    summary.chapters.forEach((c) =>
      parts.push(`${c.timestamp}  ${c.title}\n        ${c.summary}`)
    );
    parts.push("");
  }
  if (summary.importantQuotes.length) {
    parts.push("QUOTES");
    parts.push("-".repeat(60));
    summary.importantQuotes.forEach((q) => {
      const who = q.speaker ? ` — ${q.speaker}` : "";
      parts.push(`"${q.text}"${who}`);
    });
    parts.push("");
  }
  if (summary.actionItems.length) {
    parts.push("ACTION ITEMS");
    parts.push("-".repeat(60));
    summary.actionItems.forEach((a) => parts.push(`[ ] ${a}`));
    parts.push("");
  }
  if (summary.faq.length) {
    parts.push("FAQ");
    parts.push("-".repeat(60));
    summary.faq.forEach((f) => {
      parts.push(`Q: ${f.question}`);
      parts.push(`A: ${f.answer}`);
      parts.push("");
    });
  }
  if (transcript) {
    parts.push("TRANSCRIPT");
    parts.push("-".repeat(60));
    parts.push(transcript);
  }
  return parts.join("\n");
}

/* ---------- JSON ---------- */

function toJson({ summary, meta, transcript }: SummaryBundle): string {
  return JSON.stringify(
    {
      meta,
      summary,
      transcript,
      exportedAt: new Date().toISOString(),
      generator: "Hubly",
    },
    null,
    2
  );
}

/* ---------- HTML ---------- */

function escape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toHtml({ summary, meta, transcript }: SummaryBundle): string {
  const list = (items: string[]) =>
    `<ul>${items.map((i) => `<li>${escape(i)}</li>`).join("")}</ul>`;
  const checklist = (items: string[]) =>
    `<ul class="checklist">${items
      .map(
        (i) =>
          `<li><span class="box">☐</span> ${escape(i)}</li>`
      )
      .join("")}</ul>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escape(summary.title)}</title>
<meta name="generator" content="Hubly" />
<style>
  :root {
    --bg: #faf7f0;
    --ink: #0c0a14;
    --muted: #5b556d;
    --line: rgba(12,10,20,0.1);
    --acid: #d6ff37;
    --accent: #6366f1;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 56px 24px; background: var(--bg); color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.65; font-size: 17px;
  }
  .wrap { max-width: 720px; margin: 0 auto; }
  header { border-bottom: 1px solid var(--line); padding-bottom: 24px; margin-bottom: 32px; }
  h1 { font-size: 38px; line-height: 1.1; margin: 0 0 12px; letter-spacing: -0.02em; }
  h2 { font-size: 22px; margin: 36px 0 10px; letter-spacing: -0.01em;
       font-family: Georgia, "Times New Roman", serif; font-style: italic; font-weight: 400; color: var(--ink); }
  .meta { color: var(--muted); font-size: 13px; }
  .meta a { color: var(--accent); }
  .lead { font-family: Georgia, "Times New Roman", serif; font-style: italic; font-size: 22px; line-height: 1.45; color: #2a2438; }
  ul, ol { padding-left: 22px; }
  li { margin: 6px 0; }
  blockquote {
    margin: 14px 0; padding: 4px 16px; border-left: 3px solid var(--acid);
    font-style: italic; color: #2a2438;
  }
  .chapters li { display: flex; gap: 12px; align-items: baseline; }
  .chapters .ts { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; color: var(--muted); min-width: 64px; }
  .checklist { list-style: none; padding-left: 0; }
  .checklist li { display: flex; gap: 8px; align-items: baseline; }
  .checklist .box { color: var(--muted); }
  .topics { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 6px; }
  .topics span {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px;
    text-transform: uppercase; letter-spacing: 0.14em;
    background: rgba(99,102,241,0.1); padding: 4px 10px; border-radius: 999px; color: var(--accent);
  }
  details.transcript { margin-top: 32px; border-top: 1px solid var(--line); padding-top: 20px; }
  details.transcript summary { cursor: pointer; font-weight: 600; }
  pre.transcript { white-space: pre-wrap; font-family: inherit; font-size: 15px; color: #2a2438; margin: 12px 0; }
  footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid var(--line);
           font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px;
           text-transform: uppercase; letter-spacing: 0.18em; color: var(--muted); }
  footer a { color: var(--ink); text-decoration: none; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <h1>${escape(summary.title)}</h1>
    <p class="meta">
      Source · <a href="https://www.youtube.com/watch?v=${escape(meta.videoId)}" target="_blank" rel="noopener">https://www.youtube.com/watch?v=${escape(meta.videoId)}</a><br/>
      ${meta.title ? `Original title · ${escape(meta.title)}<br/>` : ""}
      ${meta.channel ? `Channel · ${escape(meta.channel)}<br/>` : ""}
    </p>
  </header>

  <p class="lead">${escape(summary.shortSummary)}</p>

  <h2>Detailed summary</h2>
  <p>${escape(summary.detailedSummary).replace(/\n/g, "<br/>")}</p>

  ${summary.keyTakeaways.length ? `<h2>Key takeaways</h2>${list(summary.keyTakeaways)}` : ""}

  ${summary.chapters.length
    ? `<h2>Chapters</h2><ul class="chapters">${summary.chapters
        .map(
          (c) =>
            `<li><span class="ts">${escape(c.timestamp)}</span><span><strong>${escape(c.title)}</strong> — ${escape(c.summary)}</span></li>`
        )
        .join("")}</ul>`
    : ""}

  ${summary.importantQuotes.length
    ? `<h2>Quotes</h2>${summary.importantQuotes
        .map(
          (q) =>
            `<blockquote>“${escape(q.text)}”${q.speaker ? `<br/><small>— ${escape(q.speaker)}</small>` : ""}</blockquote>`
        )
        .join("")}`
    : ""}

  ${summary.actionItems.length ? `<h2>Action items</h2>${checklist(summary.actionItems)}` : ""}

  ${summary.faq.length
    ? `<h2>FAQ</h2>${summary.faq
        .map(
          (f) =>
            `<p><strong>${escape(f.question)}</strong><br/>${escape(f.answer)}</p>`
        )
        .join("")}`
    : ""}

  ${summary.topics.length
    ? `<div class="topics">${summary.topics.map((t) => `<span>${escape(t)}</span>`).join("")}</div>`
    : ""}

  ${transcript
    ? `<details class="transcript"><summary>Full transcript</summary><pre class="transcript">${escape(transcript)}</pre></details>`
    : ""}

  <footer>Generated with <a href="https://hubly.app">Hubly</a> · AI YouTube &amp; Podcast Summarizer</footer>
</div>
</body>
</html>`;
}
