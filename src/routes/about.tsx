import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import founder from "@/assets/founder.jpg";

const timeline = [
  { y: "1990s", t: "Apprenticeship", b: "Started in residential electrical and grew into full-system construction." },
  { y: "2000s", t: "Field leadership", b: "Led roofing, plumbing, and remodeling crews across the Tampa Bay area." },
  { y: "2010s", t: "Specialist work", b: "Kitchen remodels, structural upgrades, and high-end residential builds." },
  { y: "2020s", t: "Orbit 360", b: "Translated three decades of construction into a modern inspection studio." },
];

export function AboutPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="About" title="Built by a builder. Run like a studio." intro="Orbit 360 was founded by an electrical and construction professional with decades on the tools — translating that hands-on knowledge into the most thorough inspections in Tampa Bay." />

      <section className="px-3 md:px-5 mt-16 grid lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-5 rounded-[2rem] overflow-hidden bg-ink">
          <img src={founder} alt="Founder" className="w-full h-full object-cover aspect-[4/5]" loading="lazy" />
        </Reveal>
        <Reveal className="lg:col-span-7 rounded-[2rem] bg-card border p-8 md:p-12" delay={0.1}>
          <p className="text-xs uppercase tracking-[0.2em] text-brass">Philosophy</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[0.95] text-balance">
            We inspect homes the way we built them — every detail, every system.
          </h2>
          <p className="mt-6 text-muted">
            Most inspectors learn a checklist. We learned the trades. Decades of electrical, roofing, plumbing, and structural work means we don't just identify problems — we understand them, and we explain them in language you can act on.
          </p>
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {[["30+", "Years on the tools"], ["1000+", "Inspections delivered"], ["5.0", "Average rating"]].map(([n, l]) => (
              <div key={l} className="border-t pt-4">
                <p className="font-display text-4xl">{n}</p>
                <p className="text-sm text-muted mt-1">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-3 md:px-5 mt-24 max-w-7xl mx-auto">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-brass">Timeline</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Three decades, one obsession.</h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-4 gap-6">
          {timeline.map((t, i) => (
            <Reveal key={t.y} delay={i * 0.06} className="rounded-[1.5rem] bg-card border p-7">
              <p className="text-brass font-display text-2xl">{t.y}</p>
              <h3 className="mt-3 font-display text-xl">{t.t}</h3>
              <p className="mt-2 text-sm text-muted">{t.b}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="mt-24" />
    </PageShell>
  );
}
