import { Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function ContactBlock() {
  return (
    <section className="px-3 md:px-5 mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto rounded-[2rem] md:rounded-[2.5rem] bg-mesh bg-noise overflow-hidden">
        <div className="grid lg:grid-cols-12 gap-0">
          <Reveal className="lg:col-span-7 p-8 md:p-14 text-surface">
            <p className="text-xs uppercase tracking-[0.3em] text-brass">Schedule</p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] text-balance">
              Let's get your inspection on the calendar.
            </h2>

            <form className="mt-10 grid sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
              <Field label="Full name" name="name" />
              <Field label="Email" name="email" type="email" />
              <Field label="Phone" name="phone" />
              <Field label="Preferred date" name="date" type="date" />
              <Field label="Property address" name="address" full />
              <Field label="Service needed" name="service" full placeholder="Residential / Commercial / Roof / etc." />
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.18em] text-surface/60 mb-2">Tell us about the property</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/15 rounded-2xl px-5 py-4 text-surface placeholder:text-surface/40 focus:outline-none focus:border-brass" />
              </div>
              <button className="sm:col-span-2 group pill bg-brass text-ink py-4 font-medium hover:bg-brass-soft transition-colors flex items-center justify-center gap-3">
                Request inspection
                <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
              </button>
            </form>
          </Reveal>

          <div className="lg:col-span-5 p-8 md:p-14 glass border-l border-white/10 text-surface">
            <p className="text-xs uppercase tracking-[0.3em] text-brass">Direct lines</p>
            <h3 className="mt-3 font-display text-3xl">Talk to a real inspector.</h3>
            <p className="mt-3 text-surface/70">No call centers. No menus. The phone goes straight to the team.</p>

            <ul className="mt-10 space-y-6">
              <Info icon={<Phone className="h-4 w-4" />} label="Call" value="(813) 360-0000" />
              <Info icon={<Mail className="h-4 w-4" />} label="Email" value="hello@orbit360.com" />
              <Info icon={<MapPin className="h-4 w-4" />} label="Service area" value="Tampa Bay, FL" />
              <Info icon={<Clock className="h-4 w-4" />} label="Hours" value="Mon–Sat · 7am–7pm" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", full, placeholder }: { label: string; name: string; type?: string; full?: boolean; placeholder?: string }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-xs uppercase tracking-[0.18em] text-surface/60 mb-2">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/15 rounded-full px-5 py-3.5 text-surface placeholder:text-surface/40 focus:outline-none focus:border-brass"
      />
    </div>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <li className="flex items-center gap-4">
      <span className="h-11 w-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brass">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-surface/50">{label}</p>
        <p className="font-display text-lg">{value}</p>
      </div>
    </li>
  );
}
