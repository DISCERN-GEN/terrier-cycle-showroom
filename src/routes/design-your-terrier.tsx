import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { DesignTeaser } from "@/components/site/DesignTeaser";

export const Route = createFileRoute("/design-your-terrier")({
  head: () => ({ meta: pageMeta("Design Your Terrier — Coming Soon | VaVa Voom Cycles", "An interactive Terrier design studio is coming soon. Personalise your bike today via our WhatsApp design catalogue.") }),
  component: () => <section className="mx-auto max-w-7xl px-4 py-16 md:py-24"><DesignTeaser headingLevel="h1" /></section>,
});
