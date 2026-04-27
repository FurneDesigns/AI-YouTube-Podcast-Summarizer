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
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main id="top" className="relative">
      <Nav />
      {children}
      <Footer />
    </main>
  );
}
