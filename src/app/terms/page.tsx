/**
 * Terms of Service page (/terms)
 *
 * Conversational terms of service.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Prose } from "@/components/page/prose";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms of service for Scripty — what we promise, what we expect from you, billing, cancellation and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        number="L · 02"
        eyebrow="Terms"
        title={
          <>
            The{" "}
            <span className="display italic text-foreground/95">short version.</span>{" "}
            Be excellent.
          </>
        }
        subtitle="By using Scripty you agree to these terms. They’re short on purpose. The legal team got their cut, but we kept it readable."
        updated="2026-04-27"
      />
      <Prose>
        <h2>1. The service</h2>
        <p>
          Scripty (“we”, “us”) provides an AI YouTube &amp; Podcast
          summarization service available at{" "}
          <Link href="/">scripty.app</Link>. We may improve, change or discontinue
          features at any time, and will give reasonable notice when we
          remove anything you actively use.
        </p>

        <h2>2. Your account</h2>
        <p>
          You’re responsible for keeping your credentials safe and for any
          activity under your account. Tell us at{" "}
          <a href="mailto:security@scripty.app">security@scripty.app</a> if you
          suspect compromise.
        </p>

        <h2>3. Acceptable use</h2>
        <ul>
          <li>
            Don’t use Scripty to violate copyright, harass others, or process
            content you don’t have a right to access.
          </li>
          <li>
            Don’t try to bypass plan limits or scrape the service.
          </li>
          <li>
            Don’t attempt to reverse-engineer the AI pipeline to redistribute
            it as a clone product.
          </li>
        </ul>
        <p>We can suspend accounts that violate these rules.</p>

        <h2>4. Billing</h2>
        <ul>
          <li>Free plan: no charge, capped at 2 hours of video duration total.</li>
          <li>Paid plans renew monthly. You can cancel anytime — access continues until the end of the current period.</li>
          <li>We don’t auto-charge if your usage exceeds the plan; we ask first.</li>
          <li>EU customers are billed in euros; VAT is added where applicable.</li>
        </ul>

        <h2>5. Refunds</h2>
        <p>
          Within 14 days of a paid subscription, email{" "}
          <a href="mailto:billing@scripty.app">billing@scripty.app</a> for a full
          refund — no need to justify it. After that we don’t refund the
          current period but cancellation stops future charges.
        </p>

        <h2>6. Content &amp; IP</h2>
        <p>
          You keep full ownership of the videos you point us at and the
          summaries we generate for you. We retain ownership of the Scripty
          product, brand and code.
        </p>

        <h2>7. Warranty &amp; liability</h2>
        <p>
          Scripty is provided “as is”. The AI summary is a model output and
          may contain errors — please don’t use it as the sole source for
          legal, medical or safety-critical decisions. Our total liability
          for any claim is limited to the amount you paid us in the previous
          12 months.
        </p>

        <h2>8. Termination</h2>
        <p>
          You can delete your account at any time from settings or by
          emailing us. We can terminate accounts that violate these terms;
          we’ll let you know why and give you a chance to export your
          summaries first.
        </p>

        <h2>9. Governing law</h2>
        <p>
          These terms are governed by the laws of Spain. Disputes are
          subject to the courts of Barcelona, unless local consumer law
          gives you stronger rights.
        </p>

        <h2>10. Contact</h2>
        <p>
          Questions about these terms? Write to{" "}
          <a href="mailto:hello@scripty.app">hello@scripty.app</a>.
        </p>

        <blockquote>
          TL;DR — be a good citizen, pay if you’re using paid features, and
          we’ll do everything we reasonably can to keep Scripty great.
        </blockquote>
      </Prose>
    </PageShell>
  );
}
