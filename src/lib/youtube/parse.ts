/**
 * YouTube URL helpers
 *
 * Extract videoId from common YouTube URL forms.
 *
 * Input: arbitrary URL string.
 * Output: 11-char videoId or null.
 */

const YT_ID_RE = /^[a-zA-Z0-9_-]{11}$/;

export function extractVideoId(input: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (YT_ID_RE.test(trimmed)) return trimmed;

  let url: URL;
  try {
    url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "");
  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    return YT_ID_RE.test(id) ? id : null;
  }
  if (host.endsWith("youtube.com") || host === "youtube-nocookie.com") {
    const v = url.searchParams.get("v");
    if (v && YT_ID_RE.test(v)) return v;
    const parts = url.pathname.split("/").filter(Boolean);
    // /embed/<id>, /shorts/<id>, /live/<id>, /v/<id>
    if (parts.length >= 2 && ["embed", "shorts", "live", "v"].includes(parts[0])) {
      return YT_ID_RE.test(parts[1]) ? parts[1] : null;
    }
  }
  return null;
}

export function thumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
