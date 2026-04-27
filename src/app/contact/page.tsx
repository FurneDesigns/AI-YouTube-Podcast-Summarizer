/**
 * Contact page (/contact)
 *
 * Editorial split: contact channels on the left (email, X, GitHub,
 * status), full form on the right.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, contact form.
 */
import type { Metadata } from "next";
import { Mail, MessageCircle, Code2, Activity } from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Scripty — sales, support, bug reports, press. We reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@scripty.app",
    href: "mailto:hello@scripty.app",
  },
  {
    icon: MessageCircle,
    label: "X / Twitter",
    value: "@scripty_app",
    href: "https://x.com/scripty_app",
  },
  {
    icon: Code2,
    label: "GitHub",
    value: "scripty/feedback",
    href: "https://github.com/",
  },
  {
    icon: Activity,
    label: "Status",
    value: "All systems normal",
    href: "/",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        number="C · 01"
        eyebrow="Contact"
        title={
          <>
            Say <span className="display italic text-foreground/95">hi</span>.
            We read everything.
          </>
        }
        subtitle="Whether it’s a bug, a feature idea, a partnership or just a kind note — your inbox-to-inbox shortcut is below."
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          {/* Channels */}
          <aside>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              ◦ Channels
            </p>
            <ul className="mt-4 divide-y divide-white/5 rounded-3xl border border-white/8 bg-white/[0.02]">
              {CHANNELS.map((c) => {
                const Icon = c.icon;
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.04]"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-foreground/80">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                          {c.label}
                        </span>
                        <span className="block truncate text-sm text-foreground/85">
                          {c.value}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 rounded-3xl border border-white/8 bg-white/[0.02] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                Office hours
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                We’re a small team in Europe. Replies are usually back within
                a working day, often faster.
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/55">
                Mon–Fri · 09:00–18:00 CET
              </p>
            </div>
          </aside>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
