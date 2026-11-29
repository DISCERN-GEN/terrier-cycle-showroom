import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: pageMeta("Terms — VaVa Voom Cycles", "Terms of use for the VaVa Voom Cycles website.") }),
  component: () => (
    <>
      <PageHero eyebrow="Legal · draft to be reviewed" title="Terms of use" />
      <section className="mx-auto max-w-3xl space-y-5 px-4 py-14 text-muted-foreground">
        <p>This is a placeholder and will be updated by VaVa Voom Cycles.</p>
        <p>Prices are shown in South African Rand and may change. Upgrade prices are listed separately from base prices; no order is placed on this website. Purchases are confirmed directly with VaVa Voom Cycles.</p>
        <p>Products marked Coming Soon, Coming Next or In Development are not available to buy. Replies from the AI chat assistant are for guidance only; please confirm details with us on WhatsApp.</p>
      </section>
    </>
  ),
});
