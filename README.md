# AI YouTube Video & Podcast Summarizer

Summarize long-form YouTube content — podcasts, interviews, tutorials and talks — into structured, actionable insights powered by AI.

---

## 🚀 Overview

This project is a **production-oriented AI web application** designed to transform long YouTube videos into:

* Structured summaries
* Key takeaways
* Chapters & timestamps
* Important quotes
* Actionable insights
* FAQs

Built with a strong focus on:

* Product thinking
* UX clarity
* Technical SEO
* AI integration
* Internationalization (i18n)

---

## ✨ Features

### Core Functionality

* Paste any YouTube URL
* Automatically extract transcript (when available)
* Generate structured AI summaries
* Handle long-form content (30 min – 2h+)

---

### Structured Output

Each video generates:

```json id="n2g3hj"
{
  "shortSummary": "...",
  "detailedSummary": "...",
  "keyTakeaways": [],
  "chapters": [],
  "importantQuotes": [],
  "actionItems": [],
  "faq": []
}
```

---

### UX Highlights

* Clean and minimal interface
* Step-by-step loading states
* Video preview (thumbnail + title)
* Copy & export functionality
* Error handling for edge cases

---

### 🌍 Internationalization (i18n)

* Fully translation-ready
* No hardcoded strings
* Multi-language support (EN / ES)
* SEO-aware localization (metadata + content)

---

### 🔍 SEO Optimization

* Semantic HTML structure
* Optimized metadata per page
* Open Graph & Twitter Cards
* Sitemap & robots.txt
* Structured data (schema.org):

    * FAQPage
    * SoftwareApplication
    * BreadcrumbList

---

### 🤖 AI-Ready (LLM Optimization)

This project includes machine-readable files to improve discoverability in AI systems:

* `/llms.txt`
* `/ai-profile.json`
* `/knowledge.json`
* `/services.json`

These enable better understanding by systems like ChatGPT, Gemini, or Perplexity.

---

## 💳 Authentication & Billing

The app is designed as a SaaS product with:

* User authentication
* Usage tracking
* Subscription plans via Stripe

---

### Free Tier

* 2 hours total usage
* Basic summaries

---

### Paid Plans

| Plan     | Price | Usage      | Features                    |
| -------- | ----- | ---------- | --------------------------- |
| Free     | €0    | 2 hours    | Basic summaries             |
| Starter  | €9    | 10h/month  | Detailed summaries + export |
| Pro      | €19   | 30h/month  | Advanced insights + FAQ     |
| Business | €49   | 100h/month | Full features + priority    |

---

## 🧠 How It Works

1. User submits a YouTube URL
2. Video transcript is extracted
3. Transcript is split into chunks
4. AI processes each chunk
5. Final structured summary is generated

---

## 🏗️ Tech Stack

* Next.js (App Router)
* React
* Tailwind CSS
* shadcn/ui
* OpenAI API
* Stripe (billing)
* Vercel (deployment)

---

## 📁 Project Structure

```txt id="x3lz8k"
src/
  app/
  components/
  lib/
  types/
```

* `components/` → UI components
* `lib/` → business logic
* `api/` → server routes
* `types/` → TypeScript definitions

---

## ⚙️ AI Implementation

* Prompt-based structured summarization
* JSON-only responses
* Chunking strategy for long transcripts
* Validation of AI output

---

## 🧪 Error Handling

The system handles:

* Invalid URLs
* Missing transcripts
* API failures
* Usage limits

---

## 📊 Performance

* Optimized rendering
* Minimal API calls
* Efficient data handling
* SEO-friendly structure

---

## 🧩 Future Improvements

* Audio fallback transcription (Whisper)
* Team collaboration features
* Public API access
* Saved summaries dashboard
* Multi-format export (PDF, Notion, etc.)

---

## 📦 Deliverables

* Live deployed app
* GitHub repository
* This documentation
* Explanation of:

    * Architecture
    * AI usage
    * Time invested

---

## 🧠 Product Thinking

This project was designed not as a simple feature demo, but as a scalable product:

* Clear value proposition
* Real-world UX considerations
* Monetization-ready
* AI + SEO forward-thinking

---

## 📄 License

MIT

---

## 👋 Final Note

This project reflects a strong focus on **building real products**, not just writing code.

---
