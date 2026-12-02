import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { DesignTeaser } from "@/components/site/DesignTeaser";

export const Route = createFileRoute("/design-your-terrier")({
  head: () => pageHead("/design-your-terrier", "Design Your Terrier — Coming Soon | VaVa Voom Cycles", "An interactive Terrier design studio is coming soon. Personalise your bike today via our WhatsApp design catalogue."),
  component: () => <section className="site-container py-16 md:py-24"><DesignTeaser headingLevel="h1" /></section>,
});
