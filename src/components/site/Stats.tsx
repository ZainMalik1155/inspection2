import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "./Reveal";

const stats = [
  { v: 30, suffix: "+", label: "Years construction experience" },
  { v: 1000, suffix: "+", label: "Inspections completed" },
  { v: 24, suffix: "h", label: "Report turnaround" },
  { v: 5, suffix: ".0", label: "Average client rating" },
];

export function Stats() {
  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto rounded-[2rem] md:rounded-[2.5rem] bg-mesh bg-noise p-8 md:p-16 text-surface relative overflow-hidden">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-brass">Trust, in numbers</p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] max-w-3xl text-balance">
            Three decades on the tools. Thousands of homes inspected.
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <Counter key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ v, suffix, label }: (typeof stats)[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      setN(v * ease);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, v]);

  const display = suffix === ".0" ? n.toFixed(1) : Math.round(n).toLocaleString();

  return (
    <div ref={ref} className="border-t border-white/15 pt-6">
      <p className="font-display text-5xl md:text-7xl tabular-nums">
        {display}
        {suffix !== ".0" && <span className="text-brass">{suffix}</span>}
      </p>
      <p className="mt-3 text-sm text-surface/70 max-w-[18ch]">{label}</p>
    </div>
  );
}
