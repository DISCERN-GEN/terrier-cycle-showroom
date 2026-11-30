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
      <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-3 lg:gap-10">
        <div className="border-t-2 border-primary pt-7"><p className="eyebrow">WhatsApp Business</p><p className="mt-4 font-display text-2xl font-bold">{COMPANY.phone}</p><WhatsAppButton message={MSG.general} className="mt-6">Chat on WhatsApp</WhatsAppButton></div>
        <div className="border-t border-border pt-7"><p className="eyebrow">Email</p><a href={`mailto:${COMPANY.email}`} className="mt-4 block break-words font-display text-xl font-bold hover:text-primary">{COMPANY.email}</a></div>
        <div className="border-t border-border pt-7"><p className="eyebrow">Locations</p><p className="mt-4"><strong>Factory:</strong> {COMPANY.factory}</p><p className="mt-3"><strong>Office:</strong> {COMPANY.office}</p></div>
      </section>
    </>
  ),
});
