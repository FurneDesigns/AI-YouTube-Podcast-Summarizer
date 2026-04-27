/**
 * PageShell
 *
 * Shared layout for all secondary pages: Nav at top, content slot,
 * Footer at bottom, with a small top hero spacer.
 *
 * Inputs: children.
 * Outputs: <main>.
 *
 * Dependencies: landing nav + footer.
 */
import { NavServer } from "@/components/landing/nav-server";
import { Footer } from "@/components/landing/footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main id="top" className="relative">
      <NavServer />
      {children}
      <Footer />
    </main>
  );
}
