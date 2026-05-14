import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  { q: "How long does a typical inspection take?", a: "Most residential inspections take 2.5–4 hours, depending on the size, age, and condition of the property. Commercial properties scale from there." },
  { q: "When will I receive my report?", a: "Same-day or next-morning delivery. Every report is digital, photo-rich, and easy for buyers, sellers, and realtors to navigate." },
  { q: "What systems do you inspect?", a: "Roof, structure, exterior, attic, insulation, electrical, plumbing, HVAC, kitchen, bathrooms, fireplaces, and built-in appliances — every visible and accessible system." },
  { q: "Can I attend the inspection?", a: "We strongly encourage it. The walkthrough at the end is one of the most valuable parts of the experience." },
  { q: "Do you inspect roofs, electrical, and plumbing?", a: "Yes — our founder spent decades doing those trades. We bring a builder's eye to every system." },
  { q: "What areas do you serve?", a: "Tampa, St. Petersburg, Clearwater, Brandon, Wesley Chapel, and the surrounding Tampa Bay communities." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-brass">FAQ</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[0.95] text-balance">
            Considered answers to common questions.
          </h2>
          <p className="mt-6 text-muted">
            Anything not covered? <a href="/contact" className="underline">Reach out</a> — we'll respond within the hour.
          </p>
        </Reveal>

        <div className="lg:col-span-8 divide-y border-y">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left py-7 group"
              >
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-display text-xl md:text-2xl flex-1 group-hover:text-ink-soft transition-colors">{f.q}</h3>
                  <span className={`h-10 w-10 shrink-0 rounded-full border flex items-center justify-center transition-all ${isOpen ? "bg-brass border-brass rotate-45" : ""}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-5 text-muted max-w-2xl">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
