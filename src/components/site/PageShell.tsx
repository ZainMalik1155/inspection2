import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { FloatingCTA } from "./FloatingCTA";

export function PageShell({ children, navVariant = "light" }: { children: ReactNode; navVariant?: "dark" | "light" }) {
  return (
    <div className="min-h-screen bg-surface">
      <Nav variant={navVariant} />
      <main>{children}</main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="px-3 md:px-5 pt-28 md:pt-32">
      <div className="rounded-[2rem] md:rounded-[2.5rem] bg-mesh bg-noise text-surface px-8 md:px-16 py-20 md:py-28">
        <p className="text-xs uppercase tracking-[0.3em] text-brass">{eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95] max-w-4xl text-balance">{title}</h1>
        {intro && <p className="mt-6 max-w-xl text-surface/70 text-lg">{intro}</p>}
      </div>
    </section>
  );
}
