import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { Calendar, Download, MessageSquare, FileText, Home } from "lucide-react";

const upcoming = [
  { date: "May 18", time: "9:00 AM", addr: "412 Bayshore Blvd, Tampa", type: "Residential · Signature" },
  { date: "May 22", time: "2:00 PM", addr: "1810 W Cleveland St, Tampa", type: "Pre-purchase" },
];

const reports = [
  { name: "318 S Albany Ave.pdf", date: "May 04, 2026", size: "8.4 MB" },
  { name: "2904 Kennedy Blvd.pdf", date: "Apr 27, 2026", size: "12.1 MB" },
  { name: "5612 N Florida Ave.pdf", date: "Apr 19, 2026", size: "9.7 MB" },
];

export function Dashboard() {
  return (
    <PageShell>
      <PageHeader eyebrow="Client portal" title="Welcome back, Marisol." intro="Your inspections, reports, and conversations — all in one calm place." />

      <section className="px-3 md:px-5 mt-12 max-w-7xl mx-auto grid lg:grid-cols-12 gap-5">
        <Reveal className="lg:col-span-8 rounded-[2rem] bg-card border p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl flex items-center gap-3"><Calendar className="h-5 w-5 text-brass" /> Upcoming inspections</h2>
            <button className="pill bg-ink text-surface px-4 py-2 text-sm">Schedule new</button>
          </div>
          <div className="divide-y">
            {upcoming.map((u) => (
              <div key={u.addr} className="py-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-5">
                  <div className="text-center w-14">
                    <p className="text-xs text-muted uppercase tracking-[0.18em]">{u.date.split(" ")[0]}</p>
                    <p className="font-display text-2xl">{u.date.split(" ")[1]}</p>
                  </div>
                  <div>
                    <p className="font-medium">{u.addr}</p>
                    <p className="text-xs text-muted mt-1">{u.time} · {u.type}</p>
                  </div>
                </div>
                <span className="pill bg-forest/10 text-forest text-xs px-3 py-1.5">Confirmed</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4 rounded-[2rem] bg-mesh bg-noise text-surface p-8">
          <h2 className="font-display text-2xl flex items-center gap-3"><Home className="h-5 w-5 text-brass" /> Your property</h2>
          <p className="mt-6 text-surface/70">412 Bayshore Blvd</p>
          <p className="font-display text-2xl">Tampa, FL 33606</p>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            <Stat n="3,240" l="sqft" />
            <Stat n="1998" l="built" />
            <Stat n="A+" l="grade" />
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7 rounded-[2rem] bg-card border p-8">
          <h2 className="font-display text-2xl flex items-center gap-3 mb-6"><FileText className="h-5 w-5 text-brass" /> Reports</h2>
          <div className="divide-y">
            {reports.map((r) => (
              <div key={r.name} className="py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{r.name}</p>
                  <p className="text-xs text-muted mt-0.5">{r.date} · {r.size}</p>
                </div>
                <button className="h-10 w-10 rounded-full bg-ink text-surface flex items-center justify-center hover:bg-brass hover:text-ink transition-colors"><Download className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-5 rounded-[2rem] bg-card border p-8">
          <h2 className="font-display text-2xl flex items-center gap-3 mb-6"><MessageSquare className="h-5 w-5 text-brass" /> Messages</h2>
          <div className="space-y-4">
            {[
              { from: "Inspector", body: "Report uploaded. Walkthrough Friday at 4pm?", t: "2h" },
              { from: "Scheduling", body: "Confirmed: May 18 at 9am for Bayshore Blvd.", t: "1d" },
            ].map((m) => (
              <div key={m.body} className="rounded-2xl bg-muted p-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                  <span className="font-medium text-ink">{m.from}</span><span>{m.t} ago</span>
                </div>
                <p className="text-sm">{m.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <div className="mt-24" />
    </PageShell>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
      <p className="font-display text-xl">{n}</p>
      <p className="text-xs text-surface/60 uppercase tracking-[0.15em] mt-1">{l}</p>
    </div>
  );
}
