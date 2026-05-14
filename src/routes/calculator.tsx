import { Link } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CalculatorPage() {
  const [sqft, setSqft] = useState(2000);
  const [type, setType] = useState<"residential" | "commercial">("residential");
  const [roof, setRoof] = useState(true);
  const [thermal, setThermal] = useState(true);
  const [pool, setPool] = useState(false);

  const total = useMemo(() => {
    let base = type === "commercial" ? 600 : 300;
    base += Math.max(0, sqft - 1500) * 0.08;
    if (roof) base += 75;
    if (thermal) base += 120;
    if (pool) base += 95;
    return Math.round(base);
  }, [sqft, type, roof, thermal, pool]);

  return (
    <PageShell>
      <PageHeader eyebrow="Estimate" title="Cost calculator." intro="A guide price for your property — confirmed when we see the address." />

      <section className="px-3 md:px-5 mt-16 max-w-7xl mx-auto grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-[2rem] bg-card border p-8 md:p-10 space-y-8">
          <Toggle label="Property type" options={[{v:"residential",l:"Residential"},{v:"commercial",l:"Commercial"}]} value={type} onChange={setType as (v:string)=>void} />
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs uppercase tracking-[0.18em] text-muted">Property size</label>
              <span className="font-display text-2xl tabular-nums">{sqft.toLocaleString()} <span className="text-sm text-muted">sqft</span></span>
            </div>
            <input type="range" min={500} max={8000} step={100} value={sqft} onChange={(e)=>setSqft(+e.target.value)} className="w-full accent-[oklch(0.78_0.12_78)]" />
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <Addon label="Roof report" sub="+ $75" on={roof} setOn={setRoof} />
            <Addon label="Thermal imaging" sub="+ $120" on={thermal} setOn={setThermal} />
            <Addon label="Pool & spa" sub="+ $95" on={pool} setOn={setPool} />
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[2rem] bg-mesh bg-noise text-surface p-8 md:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brass">Estimated</p>
            <motion.p key={total} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-display text-7xl">
              ${total}
            </motion.p>
            <p className="mt-3 text-surface/70">Includes inspector time, digital report, and end-of-inspection walkthrough.</p>
          </div>
          <Link to="/contact" className="mt-10 group pill bg-brass text-ink py-4 px-6 flex items-center justify-between font-medium hover:bg-brass-soft transition-colors">
            Lock in this estimate
            <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>
      </section>

      <div className="mt-24" />
    </PageShell>
  );
}

function Toggle({ label, options, value, onChange }: { label: string; options: {v:string;l:string}[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-muted mb-3">{label}</p>
      <div className="inline-flex p-1 rounded-full bg-muted">
        {options.map((o) => (
          <button key={o.v} onClick={() => onChange(o.v)} className={`pill px-5 py-2 text-sm transition-colors ${value === o.v ? "bg-ink text-surface" : "text-muted-foreground"}`}>{o.l}</button>
        ))}
      </div>
    </div>
  );
}

function Addon({ label, sub, on, setOn }: { label: string; sub: string; on: boolean; setOn: (v:boolean)=>void }) {
  return (
    <button onClick={() => setOn(!on)} className={`text-left rounded-2xl border p-4 transition-all ${on ? "bg-ink text-surface border-ink" : "bg-card hover:border-foreground/30"}`}>
      <p className="text-sm font-medium">{label}</p>
      <p className={`text-xs mt-1 ${on ? "text-brass" : "text-muted"}`}>{sub}</p>
    </button>
  );
}
