import { Reveal } from "./Reveal";
import { motion } from "framer-motion";

const rows = [
  { label: "Report detail quality", us: 98, them: 62 },
  { label: "Response time", us: 95, them: 58 },
  { label: "Construction experience", us: 99, them: 45 },
  { label: "Technology usage", us: 94, them: 50 },
  { label: "Client communication", us: 96, them: 60 },
];

export function Comparison() {
  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-brass">The difference</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[0.95] text-balance">
            How we compare to a typical inspector.
          </h2>
          <p className="mt-6 text-muted">
            We measure ourselves against industry averages — and against the standard we set for the homes we built ourselves.
          </p>
        </Reveal>

        <div className="lg:col-span-8 rounded-[2rem] bg-card border p-8 md:p-10">
          <div className="flex items-center gap-6 text-xs uppercase tracking-[0.18em] text-muted mb-6">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-brass" /> Orbit 360</span>
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-muted" /> Industry avg</span>
          </div>
          <div className="space-y-7">
            {rows.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.06}>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium">{r.label}</span>
                    <span className="text-muted tabular-nums">{r.us}% <span className="opacity-50">/ {r.them}%</span></span>
                  </div>
                  <div className="relative h-2.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${r.them}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                      className="absolute top-0 left-0 h-full bg-foreground/30"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${r.us}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                      className="absolute top-0 left-0 h-full bg-brass shadow-brass"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
