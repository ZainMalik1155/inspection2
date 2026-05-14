import { PageShell, PageHeader } from "@/components/site/PageShell";
import { ContactBlock } from "@/components/site/ContactBlock";

export function ContactPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Contact" title="Talk to a real inspector." intro="Skip the call centers. Reach the team directly — most inquiries get a response within the hour." />
      <ContactBlock />
      <div className="mt-24" />
    </PageShell>
  );
}
