import detail from "@/assets/inspection-detail.jpg";
import { Reveal } from "./Reveal";

export function Showcase() {
  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto">
        <Reveal className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden aspect-[16/9] bg-ink">
          <img
            src={detail}
            alt="Real inspection details"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14 text-surface">
            <p className="text-xs uppercase tracking-[0.3em] text-brass">In the field</p>
            <h3 className="mt-3 font-display text-3xl md:text-5xl max-w-2xl text-balance">
              Real inspections. Real expertise. Real confidence.
            </h3>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
