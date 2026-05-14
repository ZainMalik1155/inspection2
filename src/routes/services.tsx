import { PageShell, PageHeader } from "@/components/site/PageShell";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { ContactBlock } from "@/components/site/ContactBlock";
import { Reveal } from "@/components/site/Reveal";
import { Check } from "lucide-react";

const detailed = [
  { name: "Residential Inspection", systems: ["Roof & attic", "Structure & foundation", "Electrical panel", "Plumbing supply & drain", "HVAC", "Built-in appliances"] },
  { name: "Commercial Inspection", systems: ["Building envelope", "Mechanical rooms", "Roof systems", "Life-safety", "Electrical service", "ADA basics"] },
  { name: "Roof Inspection", systems: ["Tile & shingle", "Flashing", "Underlayment", "Drainage", "Penetrations", "Drone documentation"] },
  { name: "Electrical Inspection", systems: ["Service entrance", "Panel & breakers", "Grounding & bonding", "GFCI/AFCI", "Wiring methods", "Thermal imaging"] },
  { name: "Plumbing Inspection", systems: ["Supply lines", "Drains, waste, vents", "Water heater", "Fixture testing", "Leak detection", "Shut-offs"] },
  { name: "Pre-Purchase Inspection", systems: ["Negotiation summary", "Cost-impact items", "Photo report", "Realtor handoff", "Walkthrough", "Same-day delivery"] },
];

export function ServicesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Services"
        title="Inspections, engineered."
        intro="Six core services, each delivered by an inspector who has built and rebuilt the systems you're trusting them to assess."
      />
      <ServicesGrid />

      <section className="px-3 md:px-5 mt-24">
        <div className="max-w-7xl mx-auto space-y-10">
          {detailed.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.04}>
              <article className="rounded-[2rem] bg-card border p-8 md:p-12 grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-brass">0{i + 1}</p>
                  <h3 className="mt-3 font-display text-3xl md:text-4xl text-balance">{s.name}</h3>
                </div>
                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                  {s.systems.map((sys) => (
                    <div key={sys} className="flex items-center gap-3 text-sm">
                      <span className="h-7 w-7 rounded-full bg-forest/10 text-forest flex items-center justify-center"><Check className="h-3.5 w-3.5" /></span>
                      {sys}
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactBlock />
      <div className="mt-24" />
    </PageShell>
  );
}
