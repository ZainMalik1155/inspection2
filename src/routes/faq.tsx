import { PageShell, PageHeader } from "@/components/site/PageShell";
import { FAQ } from "@/components/site/FAQ";

export function FaqPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="FAQ" title="Considered answers." intro="The most common questions we get from buyers, sellers, and realtors." />
      <FAQ />
      <div className="mt-24" />
    </PageShell>
  );
}
