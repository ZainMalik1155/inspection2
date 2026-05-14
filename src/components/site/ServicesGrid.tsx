import { motion, useMotionValue, useTransform } from "framer-motion";
import { Home, Building2, HardHat, Zap, Droplets, KeyRound, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Reveal } from "./Reveal";

const services = [
  { icon: Home, title: "Residential Inspection", desc: "Full top-to-bottom review of every system in your home." },
  { icon: Building2, title: "Commercial Inspection", desc: "Property condition assessments for buyers and operators." },
  { icon: HardHat, title: "Roof Inspection", desc: "Drone-assisted survey of tiles, flashing, and underlayment." },
  { icon: Zap, title: "Electrical Inspection", desc: "Panel, grounding, and circuit health from a former electrician." },
  { icon: Droplets, title: "Plumbing Inspection", desc: "Supply lines, drains, water heaters, and fixture testing." },
  { icon: KeyRound, title: "Pre-Purchase Inspection", desc: "Negotiation-ready findings before you sign anything." },
];

export function ServicesGrid() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brass">Services</p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] max-w-2xl text-balance">
              Inspections engineered like the homes they assess.
            </h2>
          </div>
          <p className="max-w-sm text-muted">
            Six core inspection services, each backed by hands-on construction experience and modern reporting tools.
          </p>
        </Reveal>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          onMouseLeave={() => setHovered(null)}
        >
          {services.map((s, idx) => (
            <ServiceCard
              key={s.title}
              {...s}
              dimmed={hovered !== null && hovered !== idx}
              onHover={() => setHovered(idx)}
              delay={idx * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  dimmed,
  onHover,
  delay,
}: {
  icon: typeof Home;
  title: string;
  desc: string;
  dimmed: boolean;
  onHover: () => void;
  delay: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [6, -6]);
  const rotateY = useTransform(x, [-50, 50], [-6, 6]);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  return (
    <Reveal delay={delay}>
      <motion.div
        onMouseMove={(e) => {
          const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
          x.set(e.clientX - r.left - r.width / 2);
          y.set(e.clientY - r.top - r.height / 2);
          setGlow({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseEnter={onHover}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        animate={{ opacity: dimmed ? 0.45 : 1, scale: dimmed ? 0.98 : 1 }}
        transition={{ duration: 0.4 }}
        className="group relative rounded-[1.75rem] bg-card border p-7 md:p-8 overflow-hidden cursor-pointer h-full"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, oklch(0.78 0.12 78 / 0.18), transparent 50%)`,
          }}
        />
        <div className="flex items-start justify-between">
          <span className="h-12 w-12 rounded-full bg-ink text-brass flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
            <Icon className="h-5 w-5" />
          </span>
          <ArrowUpRight className="h-5 w-5 text-muted group-hover:text-ink transition-colors" />
        </div>
        <h3 className="mt-12 font-display text-2xl md:text-[26px] leading-tight">{title}</h3>
        <p className="mt-3 text-sm text-muted">{desc}</p>
        <div className="mt-8 pt-5 border-t flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted">
          <span>Included</span>
          <span className="text-forest">Same-day report</span>
        </div>
      </motion.div>
    </Reveal>
  );
}
