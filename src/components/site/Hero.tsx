import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calculator, Star, ShieldCheck, Sparkles } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { SplitText } from "./Reveal";

const slides = [
  {
    img: hero1,
    eyebrow: "Residential",
    title: "Every Detail. Every System. Every Degree.",
    sub: "Premium home inspections across Tampa Bay, built on three decades of construction expertise and modern reporting.",
  },
  {
    img: hero2,
    eyebrow: "Diagnostic",
    title: "Thermal eyes on every circuit.",
    sub: "Advanced inspection equipment paired with a builder's intuition — we read homes the way we built them.",
  },
  {
    img: hero3,
    eyebrow: "Roof & Envelope",
    title: "From the foundation to the ridge tile.",
    sub: "Drone-assisted roof reviews and full envelope assessments for residential and commercial properties.",
  },
];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[i];

  return (
    <section className="px-3 md:px-5 pt-24 md:pt-28">
      <div className="relative w-full overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-ink aspect-[4/5] md:aspect-[16/8.2] shadow-elevated">
        <AnimatePresence mode="sync">
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.img}
              alt={slide.eyebrow}
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority={i === 0 ? "high" : "auto"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/30" />
          </motion.div>
        </AnimatePresence>

        {/* Live status pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute top-5 right-5 md:top-8 md:right-8 glass pill text-surface text-xs px-4 py-2 flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-brass opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brass" />
          </span>
          Open now · Same-day reports · Licensed
        </motion.div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-12 lg:p-16 text-surface">
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${i}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="max-w-3xl"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-brass mb-5 flex items-center gap-2">
                <Sparkles className="h-3 w-3" /> {slide.eyebrow} · Tampa, FL
              </p>
              <h1 className="font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[0.95] text-balance">
                <SplitText text={slide.title} />
              </h1>
              <p className="mt-6 max-w-xl text-surface/80 text-base md:text-lg">
                {slide.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group pill bg-surface text-ink pl-6 pr-2 py-2 flex items-center gap-3 hover:bg-brass transition-colors"
            >
              <span className="text-sm font-medium">Book your inspection</span>
              <span className="h-10 w-10 rounded-full bg-ink text-surface flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              to="/services"
              className="pill border border-white/25 text-surface px-6 py-3 text-sm hover:bg-white/10 transition-colors"
            >
              View services
            </Link>
          </div>
        </div>

        {/* Slider numbers */}
        <div className="absolute left-5 bottom-5 md:left-auto md:right-8 md:top-1/2 md:-translate-y-1/2 md:bottom-auto flex md:flex-col gap-1.5">
          {slides.map((_, n) => (
            <button
              key={n}
              onClick={() => setI(n)}
              className={`group flex md:flex-col items-center gap-2 ${i === n ? "text-brass" : "text-surface/50"}`}
            >
              <span className="font-display text-sm tabular-nums">0{n + 1}</span>
              <span className={`h-px md:h-8 w-8 md:w-px transition-colors ${i === n ? "bg-brass" : "bg-surface/30"}`} />
            </button>
          ))}
        </div>

        {/* Brass orb CTA */}
        <Link
          to="/calculator"
          className="hidden md:flex absolute bottom-8 right-8 group"
        >
          <span className="relative h-28 w-28 lg:h-32 lg:w-32 rounded-full bg-brass text-ink flex flex-col items-center justify-center text-center shadow-brass">
            <span className="absolute inset-0 rounded-full border border-brass animate-ping opacity-40" />
            <Calculator className="h-5 w-5 mb-1" />
            <span className="text-[10px] uppercase tracking-[0.18em] font-medium px-3 leading-tight">
              Estimate cost
            </span>
          </span>
        </Link>
      </div>

      {/* Subhero trust row */}
      <div className="mt-3 md:mt-5 grid md:grid-cols-5 gap-3 md:gap-5">
        <Link
          to="/contact"
          className="md:col-span-2 group rounded-[1.75rem] bg-surface border p-6 md:p-8 flex items-center justify-between hover:bg-surface-warm transition-colors"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Ready when you are</p>
            <p className="mt-2 font-display text-2xl md:text-3xl">Book your inspection</p>
          </div>
          <span className="h-12 w-12 rounded-full bg-ink text-surface flex items-center justify-center group-hover:bg-brass group-hover:text-ink transition-colors">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>

        <div className="md:col-span-3 rounded-[1.75rem] bg-forest text-surface p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Trust icon={<Star className="h-4 w-4" />} label="5.0 Rated" sub="Google + Yelp" />
          <Trust icon={<ShieldCheck className="h-4 w-4" />} label="Licensed" sub="& fully insured" />
          <Trust icon={<Sparkles className="h-4 w-4" />} label="Modern reports" sub="Delivered in 24h" />
          <Trust icon={<Calculator className="h-4 w-4" />} label="30+ years" sub="Construction" />
        </div>
      </div>
    </section>
  );
}

function Trust({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) {
  return (
    <div>
      <span className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-brass">{icon}</span>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="text-xs text-surface/60">{sub}</p>
    </div>
  );
}
