# CLAUDE.md — AI YouTube Video & Podcast Summarizer

## Project Overview

This project is a **production-ready AI SaaS application** that summarizes YouTube videos (podcasts, tutorials, interviews, long-form content).

The goal is not just to build features, but to maintain:

* High code quality
* Strong UX/UI consistency
* Full internationalization (i18n)
* SEO optimization (including AI discoverability)
* Scalable architecture

---

## Core Principles

1. Think like a SaaS product, not a demo
2. Avoid quick hacks — prioritize maintainability
3. Every feature must be reusable and modular
4. UX clarity is as important as functionality
5. Never hardcode user-facing text
6. Always consider SEO implications
7. Optimize for AI readability (LLMs + structured content)

---

## Internationalization (i18n) — REQUIRED

### Rules

* NEVER hardcode user-facing strings
* ALL text must be translated
* Use a centralized i18n system

### Structure

```txt
/locales/
  en.json
  es.json
```

### Example

```json
{
  "hero.title": "AI YouTube Summarizer",
  "hero.subtitle": "Summarize long videos in seconds"
}
```

### Usage

```ts
t("hero.title")
```

---

### SEO + i18n

* Each language must have:

    * Localized metadata (title, description)
    * Localized URLs if possible (`/en`, `/es`)
* Avoid duplicate content across languages
* Generate hreflang tags

---

## File Documentation — REQUIRED

Every file MUST include a top-level comment explaining:

* Purpose
* Inputs
* Outputs
* Dependencies

### Example

```ts
/**
 * Summarize Route
 *
 * Handles YouTube summarization requests.
 *
 * Input:
 * - youtubeUrl (string)
 *
 * Output:
 * - structured summary JSON
 *
 * Dependencies:
 * - OpenAI API
 * - transcript extraction logic
 */
```

---

## Architecture Rules

* Use clear separation of concerns
* Keep logic inside `/lib`
* UI components must be presentational when possible
* Avoid business logic inside components

### Layers

```txt
components → UI only
lib → logic
api → orchestration
types → contracts
```

---

## AI Integration Rules

### Prompting

* Always request **structured JSON output**
* Never accept free text responses
* Validate AI responses before using them

### Summary Output

Must include:

* shortSummary
* detailedSummary
* keyTakeaways
* chapters
* quotes
* actionItems
* faq

---

### Long Content Handling

* Split transcript into chunks
* Summarize progressively
* Merge results

---

## Error Handling

* Never fail silently
* Always return structured error responses
* Show user-friendly messages

### Example

```json
{
  "error": "TRANSCRIPT_NOT_AVAILABLE"
}
```

---

## SEO Requirements

Every page must include:

* Metadata (title, description)
* Open Graph tags
* Canonical URL
* Structured data (schema.org)

### Required Schemas

* FAQPage
* SoftwareApplication
* BreadcrumbList

---

## AI Discoverability (LLM Optimization)

Expose machine-readable files:

* `/llms.txt`
* `/ai-profile.json`
* `/knowledge.json`
* `/services.json`

These must be:

* Accurate
* Updated with features
* Consistent with product behavior

---

## Performance

* Optimize images
* Avoid unnecessary API calls
* Use caching where possible
* Avoid blocking UI

---

## Authentication & Billing Rules

### Usage Control

* ALWAYS check user usage BEFORE calling AI
* Never allow free unlimited usage

### Stripe

* Use Checkout sessions
* Handle webhooks securely
* Sync subscription state with DB

---

## UX/UI Rules

* Use consistent spacing and typography
* Provide clear loading states
* Avoid clutter
* Prioritize readability of summaries

---

## Component Rules

* Small, reusable components
* No duplicated UI logic
* Use composition over large components

---

## Naming Conventions

* Use clear, descriptive names
* Avoid abbreviations unless obvious
* Keep consistency across files

---

## Code Quality

* Use TypeScript strictly
* Avoid `any`
* Use explicit types
* Validate external data

---

## Security

* Never expose API keys
* Validate all inputs
* Sanitize user data

---

## Future-Proofing

Always consider:

* Scalability
* Multi-language expansion
* API exposure
* AI agent compatibility

---

## Final Rule

When in doubt:

→ Prioritize clarity, structure, and long-term maintainability over speed.

---
