/**
 * Privacy page (/privacy)
 *
 * Plain-English privacy policy. Editorial typography via the shared
 * Prose component.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives.
 */
import type { Metadata } from "next";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Prose } from "@/components/page/prose";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Scripty handles your data. Plain English: what we collect, why, where it lives, and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        number="L · 01"
        eyebrow="Privacy"
        title={
          <>
            Your data, in{" "}
            <span className="display italic text-foreground/95">plain English.</span>
          </>
        }
        subtitle="No dark patterns, no surprise data sharing, no tracking beyond what we need to keep the lights on."
        updated="2026-04-27"
      />
      <Prose>
        <p>
          This policy explains what data Scripty collects when you use our
          AI YouTube &amp; Podcast Summarizer, why we collect it, where it
          lives, and how to ask us to delete it. If anything below is
          unclear, email{" "}
          <a href="mailto:privacy@scripty.app">privacy@scripty.app</a> and a
          human will reply.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Account data</strong> — email, hashed password (or magic-
            link token), display name. Used to authenticate you.
          </li>
          <li>
            <strong>Usage data</strong> — minutes of video processed, tied to
            your account. Used to enforce plan limits and bill correctly.
          </li>
          <li>
            <strong>Saved summaries</strong> — only the summaries you
            explicitly save. Transcripts are processed in memory and are not
            persisted unless you save them.
          </li>
          <li>
            <strong>Operational logs</strong> — request status, error codes,
            anonymized timing data. Retained for 30 days for debugging.
          </li>
        </ul>

        <h2>What we don’t collect</h2>
        <ul>
          <li>We don’t track you across the web.</li>
          <li>We don’t sell your data, ever.</li>
          <li>
            We don’t store the raw transcript of every video you summarize.
          </li>
          <li>We don’t train models on your saved summaries.</li>
        </ul>

        <h2>Where the data lives</h2>
        <p>
          Scripty runs on Vercel and uses a managed Postgres database
          (regions in Europe and North America). Stripe handles billing
          data; we never see your full card number. AI inference is
          performed via the OpenAI API per OpenAI’s data usage policy.
        </p>

        <h2>Your rights</h2>
        <p>
          You can request a copy of all your data, correct anything that’s
          wrong, or ask us to delete your account at any time. Email{" "}
          <a href="mailto:privacy@scripty.app">privacy@scripty.app</a> and we’ll
          act within 30 days. If you’re in the EU/UK, you have GDPR rights;
          if you’re in California, CCPA rights apply.
        </p>

        <h2>Cookies</h2>
        <p>
          We use a small number of first-party cookies for authentication
          and remembering your language preference. We don’t use
          third-party advertising cookies.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          When we make material changes we’ll bump the date at the top of
          this page and email account holders. Older versions are kept on
          request.
        </p>

        <blockquote>
          Privacy at Scripty is a product principle, not a checkbox.
        </blockquote>
      </Prose>
    </PageShell>
  );
}
