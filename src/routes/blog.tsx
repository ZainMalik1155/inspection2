import { Link } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { ArrowUpRight } from "lucide-react";

export const posts = [
  { slug: "first-time-homebuyer-tips", title: "What every first-time homebuyer should ask their inspector", read: "6 min", cat: "Homebuyers" },
  { slug: "roof-warning-signs", title: "Five roof warning signs you can spot from the curb", read: "4 min", cat: "Roof" },
  { slug: "electrical-safety", title: "Electrical safety: a builder's guide to your panel", read: "8 min", cat: "Electrical" },
  { slug: "what-inspectors-look-for", title: "Inside the inspector's mind: what we actually look for", read: "7 min", cat: "Process" },
  { slug: "tampa-climate-issues", title: "Tampa's climate and the homes that survive it", read: "9 min", cat: "Local" },
  { slug: "plumbing-inspection-guide", title: "A plain-English guide to plumbing inspections", read: "5 min", cat: "Plumbing" },
];

export function BlogPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Journal" title="Field notes from the studio." intro="Long-form thinking on inspections, Tampa real estate, and the systems that hold homes together." />

      <section className="px-3 md:px-5 mt-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-5">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <Link to={`/blog/${p.slug}`} className="group block rounded-[2rem] bg-card border p-8 md:p-10 hover:bg-surface-warm transition-colors">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted">
                <span className="text-brass">{p.cat}</span>
                <span>{p.read}</span>
              </div>
              <h2 className="mt-8 font-display text-3xl md:text-4xl leading-[1] text-balance">{p.title}</h2>
              <div className="mt-10 flex items-center justify-between">
                <span className="text-sm text-muted">Read article</span>
                <span className="h-10 w-10 rounded-full bg-ink text-surface flex items-center justify-center group-hover:bg-brass group-hover:text-ink transition-colors"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
      <div className="mt-24" />
    </PageShell>
  );
}
