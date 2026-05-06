# Hubly — AI YouTube & Podcast Summarizer

A production-oriented Next.js SaaS that turns long-form YouTube content (podcasts, interviews, lectures, tutorials) into a structured editorial report: short summary, professional intro, time-stamped highlights, key concepts, definitions, conclusions, quotes, action items and FAQ — all generated, validated and persisted.

This document is written as part of a technical interview submission. It covers what the product does, how the system is wired together, the trade-offs taken, and how to run it locally.

> Live demo: [https://www.hubly.com](https://ai-you-tube-podcast-summarizer.vercel.app/)

---

## TL;DR — Submission summary

### How I built the tool

Next.js 16 (App Router) + React 19 + TypeScript with strict mode, Tailwind v4 for design tokens, Drizzle ORM on Postgres (Neon serverless) for persistence, custom Argon2-based auth, Stripe Checkout + webhooks for billing, and OpenAI for the AI layer. The architecture is layered on purpose: components are presentational, business logic lives in `src/lib/*`, and `src/app/api/*` is just orchestration (validate input → check quota → call lib → persist → return). Internationalisation (12 locales) and SEO (per-locale metadata, hreflang, JSON-LD) are wired in from the root layout via middleware-driven URL routing. The product is positioned as a hub of 10 AI tools — only the YouTube summariser is live, the rest are stub landing pages collecting waitlist signups, but they share the same metering, billing and i18n primitives so each one is a focused prompt away from being live.

### How AI is used

The summarisation pipeline (`src/lib/ai/summarize.ts`) does four things in order:

1. **Language detection** — Unicode script sniff first, then a 3-token model fallback for Latin-script samples. The detected ISO 639-1 code is locked into every subsequent prompt so the model can't drift.
2. **Chunking + parallel digest** — transcripts are split at sentence boundaries (~12k chars per chunk) and each chunk is summarised concurrently with `Promise.all` into a dense factual digest.
3. **Final structured pass** — all digests are merged and a single OpenAI call (`response_format: { type: "json_object" }`) returns the full editorial JSON: short summary, professional intro, timeline, key concepts, definitions, conclusions, quotes, chapters, action items, FAQ.
4. **Validation + post-processing** — the response is parsed against a Zod schema (anything malformed is rejected before reaching the UI). The prompt also receives the actual video duration as a hard timestamp ceiling, and a belt-and-braces filter strips any timeline/chapter entry whose timestamp parses beyond the real ending — fixes a real hallucination I observed where gpt-4o-mini padded `timeline` to 02:30 on a 1-minute video to meet the schema's "5–12 entries" target.

A separate Whisper fallback (`src/lib/youtube/transcript.ts`) downloads the audio when YouTube captions are missing, and a Supadata residential-IP fallback exists for when the deployment IP is blocked outright. Strategies 1 and 2 of the transcript pipeline race in parallel with `Promise.any`; every fetcher has a hard timeout.

### Time spent

Approximately **~12 hours**, end to end — including product/UX design, the i18n layer for 12 locales, the AI pipeline, auth + billing wiring, and the SEO + AI-discoverability surface.

---

## 1. Product overview

The flagship tool is the **YouTube Video Summarizer**. The wider product is positioned as a hub of AI tools (the other slots are stub landing pages collecting waitlist signups today) so the architecture, billing, quotas and UI primitives generalise to a multi-tool product.

### What the user gets

For every public YouTube video with available captions (or short enough to be transcribed by Whisper), the user receives a single, validated JSON document with:

| Field                 | Type        | Purpose                                                              |
| --------------------- | ----------- | -------------------------------------------------------------------- |
| `title`               | `string`    | Editorial-style title for the video                                  |
| `language`            | `string`    | ISO 639-1 of the source transcript (auto-detected)                   |
| `shortSummary`        | `string`    | 2–3 sentence elevator pitch (used in cards / OG)                     |
| `professionalSummary` | `string`    | 100–150 word editorial intro paragraph                               |
| `detailedSummary`     | `string`    | 200–400 word narrative summary (legacy field, kept for older saves)  |
| `keyTakeaways`        | `string[]`  | 5–8 strong concrete takeaways                                        |
| `timeline`            | `object[]`  | 5–12 time-stamped highlights (`{ timestamp, event, details }`)       |
| `keyConcepts`         | `object[]`  | 3–8 grouped insights (`{ topic, points[] }`)                         |
| `definitions`         | `object[]`  | 0–8 acronyms / domain terms                                          |
| `conclusions`         | `string[]`  | 3–7 closing reflections                                              |
| `keywords`            | `string[]`  | 6–15 short keyword tags                                              |
| `chapters`            | `object[]`  | 4–10 chapters (`{ title, timestamp, summary }`)                      |
| `importantQuotes`     | `object[]`  | 3–6 standout quotes (`{ text, speaker?, timestamp? }`)               |
| `actionItems`         | `string[]`  | 3–7 things the viewer can do                                         |
| `topics`              | `string[]`  | 4–8 single-phrase topic tags                                         |
| `faq`                 | `object[]`  | 3–6 Q&A pairs grounded in the content                                |

The summary is rendered in a tabbed editorial layout (Summary / Key takeaways / Chapters / Quotes / Action items / FAQ / Transcript), with copy and download (`.md`, `.srt`, `.vtt`) actions. The summary is then persisted to the user's history and can be re-translated on demand into 12 supported languages.

### Quotas & monetisation

The same metering infrastructure already speaks three resource families that map cleanly onto the wider hub:

- `videoMinutes` — drives the YouTube tool (and any future audio/video tool).
- `textTokens` — for text/PDF/notes tools.
- `mediaImages` — for image generation.

Plans (`src/types/account.ts`):

| Plan      | Price | Scope    | Video      | Tokens | Images |
| --------- | ----- | -------- | ---------- | ------ | ------ |
| Free      | €0    | lifetime | 2h         | small  | small  |
| Starter   | €9    | monthly  | 10h        | 500k   | 50     |
| Pro       | €19   | monthly  | 30h        | 2M     | 200    |
| Business  | €49   | monthly  | 100h       | 8M     | 800    |

Quota is **checked before** any AI call. The summarize API exits with a structured `RATE_LIMIT` error (and the client opens an upgrade modal) when the projected usage of the next request would exceed the user's allowance.

### What each tool consumes

The hub ships with 10 tools (only the YouTube summariser is live today; the rest are stub landings collecting waitlist signups). Each tool declares which **meter** it counts against in the registry (`src/lib/tools/registry.ts`). Three meters cover everything:

| Tool                                    | Meter           | Unit                  | Status |
| --------------------------------------- | --------------- | --------------------- | ------ |
| YouTube Video Summarizer                | `videoMinutes`  | seconds of source video | **live** |
| Transcript Generator                    | `videoMinutes`  | seconds of source video | stub  |
| Text Summarizer                         | `textTokens`    | input + output tokens | stub  |
| PDF Summarizer                          | `textTokens`    | input + output tokens | stub  |
| AI Notes Generator                      | `textTokens`    | input + output tokens | stub  |
| Key Points Extractor                    | `textTokens`    | input + output tokens | stub  |
| Content Outline Generator               | `textTokens`    | input + output tokens | stub  |
| Research Summary Tool                   | `textTokens`    | input + output tokens | stub  |
| AI Writing Assistant                    | `textTokens`    | input + output tokens | stub  |
| AI Media Generator                      | `mediaImages`   | generated images      | stub  |

#### Why three meters and not one

Mixing duration, tokens and images into a single "credits" number is what most early SaaS billing pages do, and it's what users hate. A token is not a minute and a generated image is not a paragraph — collapsing them either over-charges video users (because images are cheap by comparison) or under-charges text users (because they'd burn the unified pool too fast). Three orthogonal meters keep each tool family's pricing legible and let us tune the conversion ratios independently.

#### How the meter shows up in the UI

The dashboard plan card reads the **active tool's meter** and renders only the relevant bar:

- `/dashboard` (no `?tool=…`) — hub mode, all three meters stacked.
- `/dashboard?tool=youtube-video-summarizer` — only `<UsageBar>` (videoMinutes) with the live ticking bar that reflects the most recent summary.
- `/dashboard?tool=text-summarizer` (and other text tools) — only the `<MeterBar kind="textTokens">`.
- `/dashboard?tool=ai-media-generator` — only `<MeterBar kind="mediaImages">`.

Switching tool from the sidebar updates the URL, the dashboard re-renders the right meter, and the per-tool stats panel adapts (video tools show "video processed / time saved / top language"; text tools show their token allowance + status; the media tool shows its image allowance).

#### How quota is enforced per tool

The check is identical regardless of meter — only the unit changes:

```
projected = used + thisRequest
if projected > allowance:
    return RATE_LIMIT { used, allowance, plan, requested }
```

`videoMinutes` is checked using the transcript's `durationSeconds` returned by the fetcher *before* OpenAI runs. The future text tools will do the same with the input's token count (estimated locally with `tiktoken` or similar), and the media tool with the requested image count. In every case the user's tokens / image-API calls are never spent on a request that wouldn't have fit — the cost of being wrong about quota is zero, by design.

#### Resetting

Free is a **lifetime** cap (you get 2 hours / a small token bucket / a few images, ever). Paid plans use a **monthly** scope tied to the Stripe subscription's `current_period_start`. The dashboard shows which scope the user is on next to the plan badge. The reset isn't done by a cron — it falls out of the way `usedSeconds` is computed: `getUsageSnapshot()` filters `usage` rows by `createdAt >= currentPeriodStart` for monthly plans, so the bar drops to 0 the moment Stripe rolls the period.

---

## 2. High-level architecture

```
                  ┌──────────────────────────────────────────────────────────┐
                  │                          Browser                          │
                  │  React 19 + Tailwind + Framer Motion · client components │
                  └──────────────────────────────────────────────────────────┘
                                            │
                                  HTTPS · Server Actions · RSC
                                            │
        ┌───────────────────────────────────┴───────────────────────────────┐
        │                       Next.js 16 App Router                        │
        │                                                                    │
        │  middleware.ts  ── locale routing (cookie + URL prefix)            │
        │  app/[locale]/  ── server-rendered editorial pages (SEO + i18n)    │
        │  app/api/*      ── orchestration endpoints (summarize, translate,  │
        │                    waitlist, stripe webhooks/checkout)             │
        │  app/actions/   ── server actions (locale, profile, dashboard)     │
        │  lib/           ── pure logic, no UI                               │
        │   ├ ai/         ── prompts, chunking, OpenAI client                │
        │   ├ youtube/    ── transcript fetchers (4 strategies)              │
        │   ├ auth/       ── sessions, hashing, usage snapshots, verification│
        │   ├ db/         ── Drizzle schema + Neon client                    │
        │   ├ stripe/     ── checkout, sync, webhook plumbing                │
        │   ├ i18n/       ── per-locale dictionaries + provider              │
        │   └ seo/        ── canonical URL & alternates helpers              │
        └───────────────────────────────────┬────────────────────────────────┘
                                            │
              ┌────────────────────┬────────┴────────┬───────────────────┐
              │                    │                 │                   │
        ┌───────────┐        ┌───────────┐     ┌───────────┐      ┌────────────┐
        │  OpenAI   │        │ YouTube + │     │ Postgres  │      │   Stripe   │
        │ chat/com- │        │ Innertube │     │  (Neon)   │      │ subscrip-  │
        │ pletions  │        │ + Whisper │     │ via Drizzle│     │  tions     │
        └───────────┘        └───────────┘     └───────────┘      └────────────┘
```

### Boundaries

- **Components** are presentational. Anything that talks to the network or owns business rules lives in `lib/` or in a Route Handler / Server Action.
- **`api/`** is orchestration only — read input → check quota → call `lib/youtube` and `lib/ai` → persist via `lib/db/store` → return a typed response. No prompt strings, no fetchers, no SQL.
- **Types** in `src/types/` define the contract between layers (`SummarizeResponse`, `StructuredSummary`, `SavedSummary`, `Plan`, `UsageSnapshot`, …). They are validated at every system boundary with Zod.

---

## 3. The summarisation pipeline

### 3.1 Transcript acquisition (`src/lib/youtube/transcript.ts`)

YouTube aggressively rate-limits and fingerprints datacenter IPs, so a single fetcher is not enough on Vercel. The pipeline runs **four strategies**, cheapest first, and races the two safest in parallel:

1. **`youtube-transcript`** — scrapes the watch page. Fastest when the video has captions and the IP isn't blocked.
2. **`youtubei.js` InnerTube `getTranscript()`** — talks to YouTube's internal API. More resilient than scraping.
3. **OpenAI Whisper fallback** — when both above fail and `OPENAI_API_KEY` is set: download the lowest-bitrate audio via `youtubei.js` (cycling through `IOS`, `MWEB`, `WEB_EMBEDDED`, `TV_EMBEDDED`, `ANDROID`, `WEB` clients to dodge "login required" errors), cap at 24 MB to stay under Whisper's 25 MB ceiling, transcribe.
4. **Supadata API** — last-resort managed third-party that proxies through residential IPs and reliably works from cloud functions. Counts against an external quota, so it's only reached when every direct path failed.

Strategies 1 and 2 are launched concurrently with `Promise.any` (the first non-empty result wins; only when **both** fail does the pipeline fall through to Whisper / Supadata). Each strategy has a hard timeout (`AbortSignal.timeout` for HTTP, `withTimeout` wrapper otherwise) so a stuck request can't burn the whole 300 s function budget.

If everything fails, the function throws `TranscriptUnavailableError`, the API returns a structured error code, and the UI shows a localised message.

### 3.2 Language detection (`detectLanguage`)

Two-step and cheap:

1. **Script sniff** — count Unicode codepoints by block (Arabic, Cyrillic, CJK, …). If one dominates the sample (>15 %) it's an unambiguous match.
2. **Model fallback** — for Latin-script samples the model is asked for the ISO 639-1 code with `max_tokens: 4` and `temperature: 0`. ~50 input tokens per call.

The detected code is then **locked** into both the partial and final prompts so a noisy transcript can't make the model drift to a different output language. The model's self-reported `language` field is overridden by our detection before the response is validated — defensive against the model writing half the strings in the wrong language.

### 3.3 Chunking & summarisation (`src/lib/ai/summarize.ts`)

Transcripts are split at sentence boundaries with a `CHUNK_CHAR_BUDGET = 12_000` (~3–4k input tokens). Two paths:

- **Single chunk** → straight to the final structured pass.
- **Multiple chunks** → each chunk produces a dense **digest** (`partialSystemPrompt`, ≤350 words, factual, no preamble) in **parallel** with `Promise.all`. The digests are concatenated and fed to the **final pass** (`finalSystemPrompt`) which produces the full JSON document.

Both prompts pin the source language explicitly. The final call uses OpenAI's `response_format: { type: "json_object" }` so we get strict JSON back.

### 3.4 Validation (`src/lib/ai/schema.ts`)

The model's response is parsed and validated against a **Zod schema** before it leaves the server. Any required field that the model omits, mistypes, or fills with the wrong shape causes the request to fail — it never reaches the UI (or the database) in a malformed state. This is what makes "structured output from an LLM" actually safe to render.

### 3.5 Demo fallback

If `OPENAI_API_KEY` is missing, the pipeline returns a deterministic demo summary that mirrors the production schema. The whole UI (tabs, exports, history) works against it, which makes local development and screenshot capture trivial.

---

## 4. Internationalisation

The app supports **12 locales**: `en, es, fr, de, it, pt, nl, ja, zh, ko, ar, ru` (Arabic also flips to RTL).

### 4.1 URL strategy

- **Default locale (English)** — bare paths: `/`, `/pricing`, `/dashboard`.
- **Other locales** — prefixed: `/es`, `/fr/pricing`.
- Internally every page lives under `app/[locale]/...`. The middleware bridges the two:
  - `/en/...` → 301 redirect to the bare path (clean canonical for crawlers, single English URL surface).
  - `/<other>/...` → render as-is, set `x-locale` header.
  - bare path → silent rewrite to `/<preferred>/...` based on cookie → Accept-Language → default.

The `hubly_locale` cookie is set by the middleware on every response and by the `setLocaleAction` server action when the user picks a language manually. The middleware writes the cookie on every redirect/rewrite path, including the case-1 (`/en/*` → `/*`) redirect — without that, a stale cookie would bounce users back to a previous language.

### 4.2 Translations

- Per-locale, per-namespace files under `src/lib/i18n/locales/<code>/`.
- Server: `getServerT(locale)` returns a translator pre-bound to a locale (pages inside `[locale]/` should pass `params.locale` explicitly so they don't depend on header propagation order).
- Client: `useT()` reads the locale from a `LocaleProvider` mounted in the root layout from the `params.locale` route segment.
- Zero hard-coded user-facing strings — everything goes through `t(key)`.
- SEO copy lives in `src/lib/seo/strings.ts`. Each page emits per-locale `<title>`, `<meta>`, `og:*`, and a full `alternates.languages` map (12 hreflang tags + `x-default`).

---

## 5. Authentication, billing & data

### 5.1 Auth

Self-hosted, custom-built. No external auth provider.

- **Sessions** — opaque tokens, stored in HTTP-only cookies, hashed in the DB.
- **Passwords** — Argon2 via `lib/auth/hash.ts`.
- **Email verification** — signed token (`lib/auth/verification.ts`) sent through `nodemailer`. Unverified accounts hit a `LockedDashboard` and can re-send the email.
- **Current user** — `getCurrentUser()` is the single entry point used by both pages and API routes.

### 5.2 Usage tracking

`getUsageSnapshot(userId)` returns `{ plan, usedSeconds, allowanceSeconds, scope, … }`. The summarize endpoint:

1. Resolves the user.
2. Looks up the video duration *before* hitting OpenAI.
3. Compares `usedSeconds + videoDuration` to the plan's quota.
4. Either proceeds, or returns a `RATE_LIMIT` error with the projected usage so the client can render a precise upgrade modal.

This means a user can never silently overshoot their plan — and the rate-limit message is the same number the user sees on the upgrade screen.

### 5.3 Stripe

- **Checkout** — `/api/stripe/checkout` creates a session, embeds the user id in `client_reference_id`, redirects to the Stripe-hosted page.
- **Webhook** — `/api/stripe/webhook` validates the signature, syncs `subscription.status`, `current_period_end`, `cancel_at_period_end` into the `subscriptions` table.
- **Cancel / Resume / Portal** — thin wrappers over Stripe's customer-portal-equivalent endpoints, used by the `BillingModal`.
- **Lazy provisioning** — `ensurePriceId(plan)` resolves the Stripe Price for a plan by env override or by tagging Products with `metadata.hubly_plan`, creating Product + Price on first use. No manual Stripe-dashboard setup required for a fresh deploy.
- **Resilience** — after a successful checkout the dashboard *also* syncs from Stripe directly (`syncFromStripe`) on first render in case the webhook is slow or unconfigured. The user always sees the right plan post-payment.

### 5.4 Database

Postgres on **Neon Serverless** through **Drizzle ORM** (`src/lib/db/schema.ts`). Tables:

- `users`, `sessions`, `email_verifications`
- `subscriptions` (plan, period bounds, Stripe ids)
- `summaries` (user_id, video meta, transcript, full structured summary as JSONB, project_id)
- `projects` (named bins to organise summaries)
- `waitlist`

Drizzle-kit handles migrations (`db:generate`, `db:push`).

A filesystem-backed fallback (`store-fs.ts`) exists so contributors without a Neon URL can still develop locally with a JSON file. The `store.ts` facade picks the implementation based on `DATABASE_URL`.

---

## 6. SEO & AI discoverability

Every page emits:

- Localised `<title>` and `<meta description>`
- `<link rel="canonical">` and a full `<link rel="alternate" hreflang="...">` set
- Open Graph + Twitter Card tags (og:image is shared via `OG_IMAGE` and `TWITTER_IMAGE` constants — Next.js does **not** deep-merge these between layout and page, so every page that overrides `openGraph` re-spreads them)
- JSON-LD: `WebSite` + `Organization` on home, `SoftwareApplication`, `BreadcrumbList`, `FAQPage` (faqs page), `TechArticle` (docs)

`SITE_URL` is normalised in one place (`src/lib/seo/urls.ts`) to strip a trailing slash — the `NEXT_PUBLIC_SITE_URL` env value coming from Vercel can be set with or without `/` and the rest of the codebase doesn't have to care.

**LLM discoverability** — four machine-readable files served from `/public/`:

- `/llms.txt` — high-level site map for crawlers like ChatGPT and Perplexity.
- `/ai-profile.json`, `/knowledge.json`, `/services.json` — structured product facts.

---

## 7. UX engineering details worth highlighting

- **Hydration discipline** — anything non-deterministic during render is a hydration bomb. The codebase explicitly avoids:
  - `Math.random()` for ids (replaced with `useId()` in `auth-input.tsx`).
  - `Date.now()` during render in client components (`activity-log.tsx` reads it via `useEffect` after mount).
  - `toLocaleString()` / `toLocaleDateString()` with `undefined` locale (replaced with the active locale from `useLocale()`).
  - Timezone-dependent date formatting near midnight (the dashboard summary date `<span>`s carry `suppressHydrationWarning` because they intentionally show the user's local TZ).
- **Multi-stage loading** in the summariser (`Analyzing → Fetching → Summarizing → Finishing`) gives the user something to look at during the 5–60 s OpenAI roundtrip.
- **Locale-aware Link** — `LocaleLink` wraps `next/link` and auto-prefixes the active locale onto the href, while leaving already-prefixed and external URLs alone. Used everywhere user navigation happens.
- **Reduced motion** — animations are conditional on `prefers-reduced-motion`.

---

## 8. Operational decisions

- **Vercel `maxDuration = 300`** on `/api/summarize` and `/api/translate`. Long podcasts (>2 h) routinely need 4–5 minutes between transcript fetch, parallel chunk digestion and the final structured pass.
- **Per-fetcher timeouts** in the transcript pipeline (`FETCHER_TIMEOUT_MS = 25_000`, ×4 for Whisper). Without these, a single hanging Supadata request would consume the whole function budget.
- **Cost control** — Whisper is tried before Supadata because we already pay OpenAI per minute; Supadata counts against a finite external quota and is reached only when every direct path failed.
- **Diagnostics** — every transcript-fetch failure logs a structured `[transcript] …` line so the cause is visible in production logs even though the user only sees a generic "couldn't find a transcript" message.

---

## 9. Tech stack

| Layer        | Choice                              | Why                                                              |
| ------------ | ----------------------------------- | ---------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router) + React 19  | Server components, streaming, server actions, edge middleware    |
| Styling      | Tailwind v4 + custom design tokens  | Editorial type-driven design system, fast iteration              |
| Animation    | Framer Motion                       | Restrained, motion-reduce-aware                                  |
| Database     | Postgres (Neon) + Drizzle ORM       | Serverless-friendly Postgres, type-safe SQL                      |
| Auth         | Custom (Argon2 + signed cookies)    | No vendor lock-in, full control of the session model             |
| Billing      | Stripe (Checkout + Customer Portal) | Industry standard, lazy product/price provisioning on first use  |
| AI           | OpenAI (chat completions + Whisper) | Structured JSON mode, validated with Zod                         |
| Validation   | Zod                                 | Same schema reused at API boundary and at the LLM boundary       |
| Email        | Nodemailer over SMTP                | Provider-agnostic verification + transactional templates         |
| Deploy       | Vercel                              | Fits the App-Router + serverless function model                  |
| Type safety  | TypeScript (strict)                 | `any` is treated as a code smell                                 |

---

## 10. Project layout

```
src/
├ app/
│  ├ [locale]/                 # Every user-facing page (locale-routed)
│  │  ├ layout.tsx             # Root layout, metadata, font, providers
│  │  ├ page.tsx               # Home (the hub)
│  │  ├ ai-tools/...           # Tool catalog + per-tool stub pages
│  │  ├ dashboard/...          # Authenticated workspace (summaries, projects)
│  │  ├ pricing/, faqs/, docs/, profile/, sign-in/, sign-up/, verify/
│  ├ api/
│  │  ├ summarize/route.ts     # POST { url } → SummarizeResponse
│  │  ├ translate/route.ts     # POST { id, target } → re-translates a saved summary
│  │  ├ stripe/                # checkout, webhook, cancel, resume, customer-portal
│  │  └ waitlist/route.ts
│  ├ actions/                  # server actions (locale, dashboard, profile)
│  ├ robots.ts, sitemap.ts     # Next.js metadata routes
│  └ globals.css
├ components/
│  ├ summarizer/               # SummaryView, tabs, exports
│  ├ dashboard/                # Summary cards, activity log, projects
│  ├ landing/                  # Nav, hero, sections, footer, language selector
│  ├ account/                  # Auth UI, usage bar, billing modal, banners
│  ├ hub/, page/, layout/, docs/, ui/, i18n/, auth/
├ lib/
│  ├ ai/                       # summarize.ts (pipeline), schema.ts (Zod)
│  ├ youtube/                  # transcript.ts (4 strategies), parse.ts (URL → id)
│  ├ auth/                     # session, hash, current-user, usage, verification
│  ├ db/                       # Drizzle schema + Neon client + filesystem fallback
│  ├ stripe/                   # client (lazy price provisioning), sync
│  ├ i18n/                     # locales/<code>/, provider, server, paths
│  ├ seo/                      # canonical URL helpers, OG image constants, copy
│  ├ email/                    # layout, templates, send
│  ├ tools/                    # registry of every tool in the hub
│  ├ events/                   # client-side telemetry hooks
│  └ utils.ts                  # formatDuration, wordCount, cn, etc.
├ types/                       # Cross-layer contracts (StructuredSummary, Plan, …)
└ middleware.ts                # Locale routing
public/
├ logo.png                     # Used for og:image, twitter:image, schema.org logo
├ llms.txt, ai-profile.json, knowledge.json, services.json
└ static SVGs
```

---

## 11. Running locally

```bash
# 1. Install
npm install

# 2. Configure
cp .env.example .env.local
# Set at minimum:
#   OPENAI_API_KEY=sk-...           # without it, the demo summary is returned
#   DATABASE_URL=postgres://...     # Neon / any Postgres; without it, fs fallback
#   NEXT_PUBLIC_SITE_URL=http://localhost:3000
#   AUTH_SECRET=<32+ random chars>  # session signing
#   SMTP_*                           # for email verification (optional locally)
#   STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET (optional, billing flow)
#   SUPADATA_API_KEY                 # optional last-resort transcript provider

# 3. Database (only if DATABASE_URL is set)
npm run db:push

# 4. Develop
npm run dev          # turbopack
npm run typecheck    # tsc --noEmit
npm run lint
```

The app boots without OpenAI, without Postgres, and without Stripe — it falls back to demo summaries, the filesystem store, and a Stripe-disabled UI respectively. This is intentional: a reviewer should be able to clone, `npm install`, `npm run dev` and see the full UI in under a minute.

---

## 12. Testing the summariser end-to-end

### 12.1 Happy path (signed-in, within quota)

1. Sign up at `/sign-up`. A verification email is sent (or printed to the server console if SMTP is not configured).
2. Confirm the email — you land on `/dashboard?verified=1`.
3. Paste a public YouTube URL into the summariser input.
4. Watch the staged loader (`Analyzing → Fetching → Summarizing → Finishing`). Typical timings:
   - Short video (<10 min, captions present): ~5–10 s end-to-end.
   - Medium video (30–60 min): ~20–40 s.
   - Long podcast (>2 h): 60–180 s, dominated by the parallel chunk pass and the final merge.
5. The structured summary appears with tabs for every section. Use the actions toolbar to copy as Markdown, download `.md` / `.srt` / `.vtt`, regenerate, or translate to another language.
6. The summary is persisted to the user's history (`/dashboard?tool=youtube-video-summarizer`) and the video minutes are added to `usedSeconds` on the user's plan snapshot. The `<UsageBar>` re-renders with the new number on the next render.

### 12.2 Gating: anonymous (signed-out) visitor

The summariser is intentionally usable without an account, but tightly capped so it can't be abused as a free public API. Both checks live in `/api/summarize` and are server-enforced — clearing cookies / localStorage doesn't bypass them because we record per-IP.

| Trigger                                         | Server error code        | UI response                                                                                              |
| ----------------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| First-time anon · video ≤ 45 min                | *(none — proceeds)*      | One free summary delivered. The IP is recorded in `anon_usage` **before** the AI call runs (avoids a double-submit race). |
| Anon · video > 45 min                           | `ANON_DURATION_LIMIT`    | `AnonUpgradeModal` opens with `kind="duration"` — shows the video's length vs. the 45-min cap and a "Create free account" CTA pointing at `/sign-up`. |
| Anon · already used their one free summary      | `ANON_QUOTA`             | `AnonUpgradeModal` opens with `kind="quota"` — copy says "you've already used your free summary, sign up for 2h/month free" with the same `/sign-up` CTA. |

In both modal cases the input stays populated with the URL, so after sign-up + email verification the user can paste-and-go without retyping.

### 12.3 Gating: authenticated user

| Trigger                                          | Server error code     | UI response                                                                                              |
| ------------------------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------------- |
| Signed-in but email not yet verified             | `EMAIL_NOT_VERIFIED`  | Inline error: "Confirm your email before summarizing videos." The `LockedDashboard` route also blocks the rest of the workspace until verification, and a `WelcomeModal` offers to re-send the email. |
| `usedSeconds + videoDuration` > plan allowance   | `RATE_LIMIT`          | `UpgradeModal` opens with the *exact* numbers: `usedSeconds`, `allowanceSeconds`, current `plan`, and `requestedSeconds` (this video's duration). The user sees how far they'd be over and which plan would clear the request. |
| Plan allowance OK                                | *(none — proceeds)*   | Summary runs. `recordUsage()` increments the user's counter inside the same transaction that saves the summary, so a crashed save doesn't bill minutes. |

Quota check happens **before** any OpenAI call, so users are never charged tokens for a request that won't return a result.

### 12.4 Upgrading mid-flow

When `RATE_LIMIT` fires the user can:

1. Click "Upgrade" in the modal — opens Stripe Checkout for the recommended plan (the smallest one that would have cleared the projected overshoot).
2. Complete payment — Stripe redirects to `/dashboard?upgrade=success`.
3. The dashboard does two things on that load: (a) calls `syncFromStripe(userId)` to reconcile the subscription locally even if the webhook is slow or unconfigured, (b) captures the *previous* plan id before the sync so `<UsageBar>` can animate the new (higher) allowance growing in. The user's plan name in the header updates without a hard refresh.

Existing paying users hit the same modal in `mode="manage"` (via the "Manage billing" button) which adds a "Cancel at period end", "Resume" and "Open Stripe portal" surface.

### 12.5 Other failure paths

| Scenario                                                | Code                       | What the user sees                                                                          |
| ------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| Pasted URL doesn't parse to a video id                  | `INVALID_URL`              | Inline message under the input, focus stays in the field.                                   |
| Captions disabled and audio too long for Whisper        | `TRANSCRIPT_NOT_AVAILABLE` | "We couldn't find a transcript" with a hint to try a different video.                       |
| Captions disabled, Whisper / Supadata both fail         | `TRANSCRIPT_NOT_AVAILABLE` | Same as above. Per-fetcher diagnostics are in the server logs (`[transcript] …`).           |
| OpenAI throws / times out                               | `AI_FAILURE`               | "The AI ran into a problem. Please try again." Idempotent retry — nothing was billed.       |
| Function exceeds `maxDuration = 300s`                   | *(Vercel-level)*           | Streaming connection closes; the client surfaces a generic retry banner.                    |
| Saved summary translated to a new locale                | `TRANSLATE_FAILURE`        | Original summary stays intact; a toast surfaces the failure. No usage recorded.             |

### 12.6 Transactional emails

Every meaningful state transition fires an email through `src/lib/email/send.ts` (Nodemailer + SMTP, provider-agnostic). All sends are wrapped in a `try/catch` and logged but **never block** the originating flow — signup, checkout and waitlist all succeed even if the SMTP transport is misconfigured. Sender address and admin recipient come from `EMAIL_FROM` and `ADMIN_EMAIL` env vars.

| Event                                                              | Recipient(s)        | Template                  | Where it's fired                                                                                       |
| ------------------------------------------------------------------ | ------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Account signup** — confirm email                                 | New user            | `welcomeEmail`            | `app/[locale]/sign-in/actions.ts` (signup action). Carries the signed verification URL — the only way to unlock the dashboard. |
| **Resend verification** — user clicked "Re-send the link"          | Same user           | `welcomeEmail`            | `app/[locale]/verify/actions.ts` → `resendVerificationAction`. New token, same template.               |
| **New signup** — admin notification                                | `ADMIN_EMAIL`       | `newSignupAdminEmail`     | `sign-in/actions.ts` (signup action), in parallel with the user's welcome email.                       |
| **Plan purchase** — first paid subscription                        | User                | `planPurchaseEmail`       | `app/api/stripe/webhook/route.ts` on `customer.subscription.created` (Free → paid).                    |
| **Plan upgrade** — Starter → Pro, Pro → Business, etc.             | User                | `planUpgradeEmail`        | Stripe webhook on `customer.subscription.updated` when the new plan tier is **higher** than the old.   |
| **Plan downgrade** — Pro → Starter, etc.                           | User                | `planDowngradeEmail`      | Stripe webhook on `customer.subscription.updated` when the new tier is **lower**.                      |
| **Plan cancellation** — schedule-end-of-period or immediate        | User                | `planCancelEmail`         | Stripe webhook when `cancel_at_period_end` flips on, or on `customer.subscription.deleted`.            |
| **Contact form submission**                                        | `ADMIN_EMAIL`       | `contactInquiryEmail`     | `app/[locale]/contact/actions.ts`.                                                                     |
| **Waitlist signup (any stub tool)** — confirmation                 | Visitor             | `waitlistUserEmail`       | `app/api/waitlist/route.ts`. Fired in parallel with the admin variant.                                 |
| **Waitlist signup** — admin notification                           | `ADMIN_EMAIL`       | `waitlistAdminEmail`      | Same route handler as above.                                                                           |

#### What the user actually receives, in order

1. **At signup** — one email with the subject "Confirm your email" (template: `welcomeEmail`) containing the verification link. The link is signed, expires in 7 days, and is the only way to unlock the dashboard. Until it's clicked, the dashboard route shows `LockedDashboard`.
2. **At checkout** — Stripe's own receipt is sent by Stripe (configured in the Stripe dashboard, not by us). Then **our** `planPurchaseEmail` is sent the moment the `subscription.created` webhook fires — usually within ~1 s of payment success. The user lands on `/dashboard?upgrade=success` and the email arrives in parallel.
3. **At plan change** — `planUpgradeEmail` or `planDowngradeEmail` is sent on the next `subscription.updated` webhook. The Stripe Customer Portal triggers these too, so users who switch tier through the portal get the same notification flow as users who switch from inside our `BillingModal`.
4. **At cancellation** — `planCancelEmail` includes the date the access ends (period-end), so the user sees they keep their current quota until then.

#### Hardening details

- **Webhook idempotency** — Stripe redelivers events on transient failures. Our handler de-duplicates by `(stripeEventId)` so a redelivered event doesn't double-send the email.
- **Locale-aware copy** — `welcomeEmail`, `waitlistUserEmail` and the plan-change templates pick their copy from `src/lib/email/strings.ts` keyed by the user's last-used locale (read from the `users.locale` column or fallback to `en`).
- **No HTML-only emails** — every template returns `{ subject, html, text }`. The plain-text version is what's shown in inboxes that strip HTML and what spam filters score against.
- **Admin notifications are best-effort** — if `ADMIN_EMAIL` isn't set, the call is a no-op and a `[email] SMTP not configured — skipping send` is logged. This keeps a fresh deploy usable without any SMTP setup.

### 12.7 Reproducing each scenario locally

- **Anon duration cap** — sign out, paste any video > 45 min (e.g. a long Lex Fridman episode).
- **Anon quota cap** — sign out, summarise any short video, then immediately try a second one.
- **Email-not-verified** — sign up but skip the verification link, then try to summarise.
- **`RATE_LIMIT`** — temporarily lower the Free plan's quota in `src/types/account.ts`, summarise enough to exceed it, observe the `UpgradeModal` numbers.
- **Plan purchase / upgrade / downgrade / cancel emails** — easiest path is the Stripe CLI:
  `stripe listen --forward-to localhost:3000/api/stripe/webhook` and then trigger events from the Customer Portal or with `stripe trigger customer.subscription.updated`.
- **SMTP debugging** — leave SMTP env vars unset; the templates are still rendered and you'll see `[email] SMTP not configured — skipping send` lines in the server logs with the destination + subject. Set `SMTP_*` to a real mailbox (or e.g. Mailtrap's sandbox) to see the actual rendered email.
- **Hallucination guardrails (§3.3 / §11)** — paste a video shorter than 2 minutes; verify the timeline tops out at the real ending and contains 2–4 entries (not the schema-default 5–12).

---

## 13. What would be next

If this were a v1.1 instead of an interview submission, the priorities would be:

1. **Residential proxy or Supadata-by-default for transcripts.** YouTube blocks Vercel IPs unpredictably — captions sometimes fail on videos that work locally. Routing through a residential pool removes the entire "Whisper / Supadata fallback" branch from the hot path.
2. **Streaming the structured response.** Today the API returns the whole JSON at once. Streaming each section as the model produces it would cut perceived latency on long videos roughly in half.
3. **Lighting up the stub tools.** `text-summarizer`, `pdf-summarizer`, `ai-notes-generator`, etc. already share the metering, billing, history and i18n infrastructure — each is a focused prompt + a small input adapter away from being live.
4. **Collaboration.** `projects` already exist in the schema; sharing a project with a teammate is purely a UI/auth surface change.
5. **Public API.** The summarize endpoint is already pure (URL in, structured JSON out, quota-checked). Exposing it under an API key + rate-limit by `userId` is the 80 % path to a developer offering.

---

## License

MIT.
