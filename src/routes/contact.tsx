import { createFileRoute } from "@tanstack/react-router";
import { COMPANY, MSG } from "@/lib/catalogue";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Contact — VaVa Voom Cycles", "Chat to VaVa Voom Cycles on WhatsApp, email us, or find our Randburg factory and Willowmore office.") }),
  component: () => (
    <>
      <PageHero eyebrow="Contact" title="Let's talk bikes.">The fastest way to reach us is WhatsApp.</PageHero>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 md:grid-cols-3">
        <div className="border border-primary p-6"><p className="eyebrow">WhatsApp Business</p><p className="mt-2 font-display text-2xl font-bold">{COMPANY.phone}</p><WhatsAppButton message={MSG.general} className="mt-5">Chat on WhatsApp</WhatsAppButton></div>
        <div className="border border-border p-6"><p className="eyebrow">Email</p><a href={`mailto:${COMPANY.email}`} className="mt-2 block font-display text-2xl font-bold break-all hover:text-primary">{COMPANY.email}</a></div>
        <div className="border border-border p-6"><p className="eyebrow">Locations</p><p className="mt-2"><strong>Factory:</strong> {COMPANY.factory}</p><p className="mt-1"><strong>Office:</strong> {COMPANY.office}</p></div>
      </section>
    </>
  ),
});
