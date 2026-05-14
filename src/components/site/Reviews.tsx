import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  { name: "Marisol G.", role: "Homebuyer, South Tampa", body: "Felt like the inspector had built our house himself. The report was so clear it became our negotiation tool." },
  { name: "Daniel R.", role: "Realtor, Coldwell Banker", body: "Clients keep asking for Orbit 360 by name. Same-day reports and zero ambiguity — exactly what closings need." },
  { name: "Priya K.", role: "Investor, Hyde Park", body: "Caught a roof issue two other inspectors missed. Saved us north of $14,000 before the deal closed." },
  { name: "Jeremiah T.", role: "Homebuyer, Westchase", body: "Modern, calm, and incredibly thorough. The walkthrough at the end made me feel like I owned the house already." },
  { name: "Anna L.", role: "Realtor, Smith & Associates", body: "Communication is the differentiator. My buyers always understand what they're getting into." },
  { name: "Marc D.", role: "Commercial buyer", body: "Treated our 12,000 sqft property with the same rigor as a single-family home. Outstanding." },
];

export function Reviews() {
  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brass">Voices</p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] max-w-2xl text-balance">
              Trusted by homebuyers and realtors across Tampa Bay.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-brass text-brass" />
            ))}
            <span className="ml-2 text-sm text-muted">5.0 average · 200+ reviews</span>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.05}>
              <article className="group rounded-[1.75rem] bg-card border p-7 h-full hover:bg-surface-warm transition-colors">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-brass text-brass" />
                  ))}
                </div>
                <p className="font-serif text-lg leading-snug text-balance">"{r.body}"</p>
                <div className="mt-8 pt-5 border-t flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{r.name}</p>
                    <p className="text-xs text-muted">{r.role}</p>
                  </div>
                  <span className="h-9 w-9 rounded-full bg-ink text-brass flex items-center justify-center text-xs font-display">
                    {r.name[0]}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
