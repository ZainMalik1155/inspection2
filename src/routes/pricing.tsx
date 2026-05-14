import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { Check, Star } from "lucide-react";
import { Link } from "react-router-dom";

const tiers = [
  { name: "Essential", price: 349, ideal: "Condos & small homes ≤ 1,500 sqft", features: ["All visible systems", "Same-day digital report", "End-of-inspection walkthrough", "30-day call-back support"] },
  { name: "Signature", featured: true, price: 489, ideal: "Single-family homes 1,500–3,500 sqft", features: ["Everything in Essential", "Thermal imaging", "Drone roof documentation", "Realtor-ready summary"] },
  { name: "Estate", price: 749, ideal: "Luxury homes & commercial 3,500+ sqft", features: ["Everything in Signature", "Pool & outbuildings", "Detailed cost-impact report", "Priority scheduling"] },
];

export function PricingPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Pricing" title="Honest pricing for considered work." intro="Three tiers, no hidden add-ons. Final pricing is confirmed when we see the property details." />

      <section className="px-3 md:px-5 mt-16 max-w-7xl mx-auto grid lg:grid-cols-3 gap-5">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <article className={`relative rounded-[2rem] p-8 md:p-10 h-full border ${t.featured ? "bg-ink text-surface border-transparent shadow-elevated" : "bg-card"}`}>
              {t.featured && (
                <span className="absolute -top-3 left-8 pill bg-brass text-ink px-3 py-1 text-xs font-medium flex items-center gap-1">
                  <Star className="h-3 w-3 fill-ink" /> Most chosen
                </span>
              )}
              <p className={`text-xs uppercase tracking-[0.2em] ${t.featured ? "text-brass" : "text-muted"}`}>{t.name}</p>
              <p className="mt-4 font-display text-6xl">${t.price}</p>
              <p className={`mt-2 text-sm ${t.featured ? "text-surface/70" : "text-muted"}`}>{t.ideal}</p>
              <ul className="mt-8 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span className={`h-6 w-6 rounded-full flex items-center justify-center ${t.featured ? "bg-brass text-ink" : "bg-forest/10 text-forest"}`}>
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-10 pill block text-center py-3.5 font-medium transition-colors ${t.featured ? "bg-brass text-ink hover:bg-brass-soft" : "bg-ink text-surface hover:bg-ink-soft"}`}
              >
                Schedule
              </Link>
            </article>
          </Reveal>
        ))}
      </section>

      <div className="mt-24" />
    </PageShell>
  );
}
