/**
 * Editorial email layout
 *
 * Reusable HTML scaffold that mirrors the Scripty visual language for
 * email clients: dark ink background, brand gradient header band, big
 * serif-italic accent in the headline, mono caption labels, acid-lime
 * CTA button. All styles are inline (most email clients strip <style>
 * tags or class selectors). Falls back to system fonts.
 *
 * Inputs: title, preheader, body HTML.
 * Outputs: full HTML string.
 *
 * Dependencies: none (pure templating).
 */

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ai-you-tube-podcast-summarizer.vercel.app";

export interface LayoutOptions {
  /** Inbox preview text (hidden in body). */
  preheader: string;
  /** Mono caption sitting above the headline. */
  eyebrow: string;
  /** Headline — pass HTML; can include <em>...</em> for italic accents. */
  headline: string;
  /** Lead paragraph under the headline. */
  intro: string;
  /** Optional list of "feature" rows (label + value). */
  highlights?: { label: string; value: string }[];
  /** Optional callout body shown in a soft card. */
  callout?: string;
  /** Optional CTA button. */
  cta?: { label: string; href: string };
  /** Optional secondary plain-text link under the CTA. */
  secondaryLink?: { label: string; href: string };
  /** Closing signature line. */
  signoff?: string;
}

export function renderEmail({
  preheader,
  eyebrow,
  headline,
  intro,
  highlights,
  callout,
  cta,
  secondaryLink,
  signoff = "— Team Scripty",
}: LayoutOptions): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="dark only" />
  <meta name="supported-color-schemes" content="dark only" />
  <title>Scripty</title>
</head>
<body style="margin:0;padding:0;background:#050409;color:#ece8f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <!-- Preheader -->
  <div style="display:none;overflow:hidden;line-height:1px;font-size:1px;max-height:0;max-width:0;mso-hide:all;color:transparent;">
    ${escapeHtml(preheader)}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#050409;padding:40px 16px;">
    <tr>
      <td align="center">
        <!-- Card -->
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background:#0b0817;border:1px solid rgba(255,255,255,0.08);border-radius:24px;overflow:hidden;">
          <!-- Gradient bar -->
          <tr>
            <td style="height:5px;background-image:linear-gradient(110deg,#6366f1,#a855f7 40%,#ec4899 75%,#fb7185);background-color:#a855f7;line-height:5px;font-size:5px;">&nbsp;</td>
          </tr>

          <!-- Header / brand -->
          <tr>
            <td style="padding:28px 32px 0 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;letter-spacing:-0.01em;color:#ffffff;">
                    Scripty
                  </td>
                  <td align="right" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(236,232,247,0.45);">
                    AI YouTube &amp; Podcast Summaries
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Eyebrow -->
          <tr>
            <td style="padding:36px 32px 0 32px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(236,232,247,0.45);">
              ◦ ${escapeHtml(eyebrow)}
            </td>
          </tr>

          <!-- Headline -->
          <tr>
            <td style="padding:14px 32px 0 32px;font-size:36px;line-height:1.1;letter-spacing:-0.02em;color:#ffffff;font-weight:500;">
              ${headline}
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:18px 32px 0 32px;font-size:16px;line-height:1.65;color:rgba(236,232,247,0.78);">
              ${escapeHtml(intro)}
            </td>
          </tr>

          ${highlights && highlights.length > 0 ? renderHighlights(highlights) : ""}
          ${callout ? renderCallout(callout) : ""}
          ${cta ? renderCta(cta, secondaryLink) : ""}

          <!-- Signoff -->
          <tr>
            <td style="padding:32px 32px 0 32px;font-size:14px;line-height:1.6;color:rgba(236,232,247,0.55);">
              ${escapeHtml(signoff)}
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:28px 32px 0 32px;">
              <div style="height:1px;background:rgba(255,255,255,0.08);"></div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px 32px 32px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(236,232,247,0.4);">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>© Scripty · Crafted for curious minds</td>
                  <td align="right">
                    <a href="${SITE}/privacy" style="color:rgba(236,232,247,0.55);text-decoration:none;">Privacy</a>
                    &nbsp;·&nbsp;
                    <a href="${SITE}/terms" style="color:rgba(236,232,247,0.55);text-decoration:none;">Terms</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderHighlights(items: { label: string; value: string }[]): string {
  return `
  <tr>
    <td style="padding:24px 32px 0 32px;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:18px;">
        ${items
          .map(
            (h, i) => `
        <tr>
          <td style="padding:14px 18px;${i !== items.length - 1 ? "border-bottom:1px solid rgba(255,255,255,0.05);" : ""}">
            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(236,232,247,0.45);">${escapeHtml(h.label)}</div>
            <div style="margin-top:6px;font-size:15px;line-height:1.5;color:rgba(236,232,247,0.9);">${escapeHtml(h.value)}</div>
          </td>
        </tr>`
          )
          .join("")}
      </table>
    </td>
  </tr>`;
}

function renderCallout(body: string): string {
  return `
  <tr>
    <td style="padding:24px 32px 0 32px;">
      <div style="background:rgba(214,255,55,0.08);border:1px solid rgba(214,255,55,0.25);border-radius:18px;padding:18px 20px;font-size:14px;line-height:1.6;color:rgba(236,232,247,0.85);">
        ${escapeHtml(body)}
      </div>
    </td>
  </tr>`;
}

function renderCta(cta: { label: string; href: string }, secondary?: { label: string; href: string }): string {
  return `
  <tr>
    <td style="padding:32px 32px 0 32px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td align="center" style="border-radius:9999px;background:#d6ff37;">
            <a href="${cta.href}" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:600;color:#050409;text-decoration:none;border-radius:9999px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
              ${escapeHtml(cta.label)} →
            </a>
          </td>
        </tr>
      </table>
      ${secondary
        ? `<div style="margin-top:14px;font-size:13px;color:rgba(236,232,247,0.55);">
             or <a href="${secondary.href}" style="color:rgba(236,232,247,0.85);text-decoration:underline;text-decoration-color:rgba(214,255,55,0.6);text-underline-offset:3px;">${escapeHtml(secondary.label)}</a>
           </div>`
        : ""}
    </td>
  </tr>`;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
