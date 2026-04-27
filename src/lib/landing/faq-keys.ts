/**
 * FAQ key list — shared between server (FAQPage schema) and client (FAQ section).
 *
 * Kept in a plain module (no "use client") so it can be imported by Server
 * Components without going through a Client Reference proxy.
 */
export const FAQ_KEYS = [
  ["section.faq.q1", "section.faq.a1"],
  ["section.faq.q2", "section.faq.a2"],
  ["section.faq.q3", "section.faq.a3"],
  ["section.faq.q4", "section.faq.a4"],
  ["section.faq.q5", "section.faq.a5"],
] as const;
