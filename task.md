# AI YouTube Video & Podcast Summarizer — Task Plan

## Overview

Build a web application that generates transcripts and structured summaries from YouTube videos (including podcasts, interviews, tutorials, and long-form content).

The goal is to deliver not just a working feature, but a **product-oriented solution** with strong UX, SEO, AI integration, and SaaS thinking (authentication + billing).

---

## ✅ Progress tracker

Legend: `[x]` done · `[~]` partial · `[ ]` not started

### Foundation
- [x] Next.js 16 + TS + Tailwind v4 + App Router scaffolded
- [x] Design system (vibrant gradient palette, animations, glass, orbs, noise)
- [x] UI primitives: Button, Card, Badge, Tabs, AmbientBackground
- [x] i18n dictionary with `t()` helper — full EN + ES, zero hardcoded strings
- [x] File-header docs on every module (per CLAUDE.md)
- [x] `.env.example` with `OPENAI_API_KEY`, `OPENAI_MODEL`, `NEXT_PUBLIC_SITE_URL`

### Core features
- [x] **1. Input** — URL paste + `extractVideoId()` covering watch / youtu.be / shorts / embed / live
- [x] **2. Video processing** — title via oEmbed, thumbnail, duration from transcript
- [x] **2. Transcript fetch** — `youtube-transcript` wrapper with `TranscriptUnavailableError`
- [x] **3. AI processing** — chunking (~12k chars), partial summaries, final merge, JSON mode
- [x] **3. Demo fallback** — structured placeholder when no `OPENAI_API_KEY` set
- [x] **3. Validation** — Zod schema on AI output before serving
- [x] **4. Output schema** — title, shortSummary, detailedSummary, keyTakeaways, chapters, importantQuotes, actionItems, topics, faq

### Pages
- [x] `/` Landing — Hero, Summarizer, How it works, Use cases, Features, FAQ, CTA, Footer
- [x] `/pricing` — 4 tiers (Free / Starter €9 / Pro €19 / Business €49), highlight, comparison
- [ ] `/dashboard` — history, usage tracking, plan info
- [ ] Sidebar with additional AI tools (placeholders)

### UX
- [x] Multi-stage loading: Analyzing → Fetching → Summarizing → Finishing (animated)
- [x] Error handling: invalid URL, no transcript, AI failure, generic — structured codes
- [x] Output UI: video preview (thumbnail + title + duration), tabs, gradient pill underline
- [x] Tabs: Summary, Key takeaways, Chapters, Quotes, Action items, FAQ, Transcript
- [x] Actions: Copy (Markdown), Download `.md`, Regenerate, New summary
- [x] Animations: Framer Motion, gradient shifts, fade-up, reduced-motion respected

### API
- [x] `POST /api/summarize` — body `{ url }`, returns `SummarizeResponse` (success/error)

### SEO + AI discoverability
- [x] Per-page metadata, OG, Twitter cards, canonical
- [x] `sitemap.ts`, `robots.ts`
- [x] FAQPage + SoftwareApplication JSON-LD on landing
- [x] `/llms.txt`, `/ai-profile.json`, `/knowledge.json`, `/services.json`
- [ ] BreadcrumbList schema (only if we add nested routes)
- [ ] Localized URLs (`/en`, `/es`) + hreflang tags

### Authentication & Billing
- [ ] Auth (Clerk or Supabase): email/password or magic link
- [ ] DB schema: `users`, `subscriptions`, `usage_records`, `summaries`
- [ ] Pre-AI usage check (plan + remaining minutes + video duration)
- [ ] Free tier enforcement (2h total)
- [ ] Stripe Checkout (`/api/stripe/checkout`)
- [ ] Stripe webhook (`/api/stripe/webhook`) — sync subscription state
- [ ] Customer portal (`/api/stripe/customer-portal`)
- [ ] Upgrade modal on limit reached
- [ ] Usage UI (e.g. "82 / 120 minutes used")

### Code quality / verification
- [x] `npm run typecheck` passes
- [x] `npm run lint` passes
- [x] `npm run build` passes (8 static routes + 1 dynamic API)
- [x] Smoke-tested: `/`, `/pricing`, `/api/summarize`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`
- [ ] Visual review in browser (your turn — http://localhost:3000)

### Optional / nice-to-haves
- [x] Markdown export
- [ ] PDF / Notion export
- [ ] Local history (no auth)
- [ ] Summary styles (bullet / narrative / academic)
- [ ] Whisper fallback when no captions available

---

## Core Features

### 1. Input

* User pastes a YouTube URL
* Validate URL and extract `videoId`

### 2. Video Processing

* Fetch basic metadata (title, thumbnail)
* Attempt to retrieve transcript (captions)

### 3. AI Processing

* Split transcript into chunks
* Generate partial summaries
* Merge into a final structured summary

### 4. Output (Structured Summary)

```json
{
  "title": "Generated title",
  "shortSummary": "...",
  "detailedSummary": "...",
  "keyTakeaways": [],
  "chapters": [
    {
      "title": "Introduction",
      "timestamp": "00:00",
      "summary": "..."
    }
  ],
  "importantQuotes": [],
  "actionItems": [],
  "topics": [],
  "faq": []
}
```

---

## Pages

### `/` — Landing Page (SEO-first)

Sections:

* Hero (clear value proposition)
* Input form (main tool)
* How it works
* Use cases (podcasts, tutorials, interviews, etc.)
* Features
* FAQ
* Sidebar with additional AI tools (placeholders)

---

### `/pricing`

* 4 pricing tiers
* Clear feature comparison
* CTA buttons (Upgrade)

---

### `/dashboard` (optional but powerful)

* User summaries history
* Usage tracking
* Plan info

---

## UX Requirements

* Clean, modern UI
* Strong loading states:

    * "Analyzing URL..."
    * "Fetching transcript..."
    * "Generating summary..."
* Error handling:

    * Invalid URL
    * No transcript available
    * AI failure

### Output UI

* Video preview (thumbnail + title)
* Tabs:

    * Summary
    * Key takeaways
    * Transcript
    * Chapters
* Actions:

    * Copy summary
    * Download Markdown
    * Regenerate

---

## Tech Stack

* Next.js (App Router)
* Tailwind CSS
* shadcn/ui
* OpenAI API
* Vercel (deployment)

---

## Architecture

```txt
src/
  app/
    page.tsx
    pricing/page.tsx
    dashboard/page.tsx
    api/
      summarize/route.ts
      stripe/
        checkout/route.ts
        webhook/route.ts
    sitemap.ts
    robots.ts

  components/
    landing/
    summarizer/
    pricing/
    dashboard/

  lib/
    youtube/
    ai/
    seo/
    billing/
    auth/

  types/
```

---

## AI Implementation

* Chunk long transcripts
* Summarize progressively
* Return structured JSON
* Avoid generic summaries
* Preserve insights

---

## SEO Requirements

* Metadata (title, description)
* Open Graph & Twitter cards
* Sitemap & robots.txt
* Structured data:

    * FAQ schema
    * SoftwareApplication schema
    * Breadcrumbs

Avoid thin content → landing must be rich.

---

## AI-Ready Enhancements (Bonus)

Expose structured files in `/public`:

### `/llms.txt`

Plain-text description for LLMs

### `/ai-profile.json`

Capabilities, inputs, outputs

### `/knowledge.json`

How the system works

### `/services.json`

Available services

Purpose:
→ Improve AI discoverability (ChatGPT, Gemini, etc.)

---

## Product Positioning

**AI YouTube Video & Podcast Summarizer**

Supports:

* Podcasts
* Interviews
* Tutorials
* Talks
* Courses

---

## Authentication & Billing

### Auth

Users can register/login:

* Email/password or magic link
* (Clerk / Supabase Auth recommended)

---

## Free Usage Model

Each user gets:

```txt
2 hours total free usage
```

Usage tracked by video duration.

---

## Pricing Plans

### Free

€0/month

* 2 hours total
* Basic summaries
* Limited history

---

### Starter

€9/month

* 10 hours/month
* Detailed summaries
* Chapters
* Export

---

### Pro

€19/month

* 30 hours/month
* Advanced summaries
* Quotes
* Action items
* FAQ

---

### Business

€49/month

* 100 hours/month
* Priority processing
* Full features

---

## Stripe Integration

Flow:

```txt
User hits limit
↓
Upgrade modal
↓
Select plan
↓
Stripe Checkout
↓
Webhook confirms
↓
Update DB
```

Endpoints:

```txt
/api/stripe/checkout
/api/stripe/webhook
/api/stripe/customer-portal
```

---

## Database Design

Tables:

### users

### subscriptions

### usage_records

Tracks minutes used:

```txt
user_id
video_id
duration_seconds
created_at
```

---

### summaries

Stores generated content.

---

## Usage Enforcement

Before processing:

```txt
Check user plan
Check usage
Check video duration
Allow or block
```

⚠️ Must happen BEFORE calling AI

---

## UX for Usage

Example:

```txt
82 / 120 minutes used
```

Limit reached:

```txt
You’ve used your free 2 hours.
Upgrade to continue.
```

---

## Optional Features

* Export Markdown
* Summary styles
* FAQ generation
* Chapter detection
* Local history

---

## Evaluation Focus

### Code

* Clean structure
* Maintainability
* Async handling

### Product

* UX quality
* Flow clarity
* Real usefulness

### SEO

* Technical implementation
* Content quality
* Performance

---

## Deliverables

* Live URL
* GitHub repo
* Explanation:

    * How built
    * How AI used
    * Time spent

---

## Notes

* Focus on polish > features
* Avoid overengineering
* Think like a SaaS product
* Show product thinking, not just code

---
