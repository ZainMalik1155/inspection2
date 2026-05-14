import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

export function HomeCalculator() {
  const [sqft, setSqft] = useState(2000);
  const [type, setType] = useState<"residential" | "commercial">("residential");
  const [roof, setRoof] = useState(true);
  const [thermal, setThermal] = useState(false);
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
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brass">Estimate</p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] max-w-2xl text-balance">
              Price your inspection in seconds.
            </h2>
          </div>
          <p className="max-w-sm text-muted">
            A guide price calibrated to your property. Final pricing confirmed when we see the address.
          </p>
        </Reveal>

        <Reveal className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-[2rem] bg-card border p-7 md:p-9 space-y-7">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted mb-3">Property type</p>
              <div className="inline-flex p-1 rounded-full bg-muted">
                {([["residential","Residential"],["commercial","Commercial"]] as const).map(([v,l]) => (
                  <button key={v} onClick={() => setType(v)} className={`pill px-5 py-2 text-sm transition-colors ${type === v ? "bg-ink text-surface" : "text-muted-foreground"}`}>{l}</button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs uppercase tracking-[0.18em] text-muted">Property size</label>
                <span className="font-display text-2xl tabular-nums">{sqft.toLocaleString()} <span className="text-sm text-muted">sqft</span></span>
              </div>
              <input
                type="range" min={500} max={8000} step={100} value={sqft}
                onChange={(e) => setSqft(+e.target.value)}
                className="w-full accent-[oklch(0.52_0.27_295)]"
              />
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted mt-2">
                <span>500</span><span>8,000</span>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted mb-3">Add-ons</p>
              <div className="grid sm:grid-cols-3 gap-3">
                <Addon label="Roof report" sub="+ $75" on={roof} setOn={setRoof} />
                <Addon label="Thermal imaging" sub="+ $120" on={thermal} setOn={setThermal} />
                <Addon label="Pool & spa" sub="+ $95" on={pool} setOn={setPool} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[2rem] bg-mesh bg-noise text-surface p-7 md:p-9 flex flex-col justify-between min-h-[360px]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-brass">Estimated total</p>
              <motion.p key={total} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-display text-7xl md:text-8xl tabular-nums">
                ${total}
              </motion.p>
              <p className="mt-3 text-surface/70 max-w-xs">Includes inspector time, digital report, and end-of-inspection walkthrough.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/contact" className="group pill bg-brass text-surface py-4 px-6 flex items-center justify-between font-medium hover:opacity-90 transition-opacity">
                Lock in this estimate
                <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
              </Link>
              <Link to="/calculator" className="text-xs uppercase tracking-[0.2em] text-surface/60 hover:text-brass transition-colors text-center">
                Open full calculator →
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Addon({ label, sub, on, setOn }: { label: string; sub: string; on: boolean; setOn: (v: boolean) => void }) {
  return (
    <button onClick={() => setOn(!on)} className={`text-left rounded-2xl border p-4 transition-all ${on ? "bg-ink text-surface border-ink" : "bg-card hover:border-foreground/30"}`}>
      <p className="text-sm font-medium">{label}</p>
      <p className={`text-xs mt-1 ${on ? "text-brass" : "text-muted"}`}>{sub}</p>
    </button>
  );
}
