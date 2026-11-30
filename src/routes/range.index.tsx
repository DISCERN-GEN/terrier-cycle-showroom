import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/catalogue";
import { pageMeta } from "@/lib/seo";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHero } from "@/components/site/PageHero";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/range/")({
  validateSearch: (s: Record<string, unknown>): { size?: string } => (typeof s["size"] === "string" ? { size: s["size"] } : {}),
  head: () => ({ meta: pageMeta("Terrier Range — VaVa Voom Cycles", "All nine Terrier sizes from 12\" to the 27.5\" flagship, with base prices and availability.") }),
  component: RangePage,
});

function RangePage() {
  const { size } = Route.useSearch();
  const navigate = Route.useNavigate();
  const list = size ? products.filter((p) => p.slug === size) : products;
  const chip = (active: boolean) => cn("h-11 min-w-14 rounded-sm border px-4 font-mono text-xs uppercase", active ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90" : "border-border hover:border-foreground");
  return (
    <>
      <PageHero eyebrow="Terrier catalogue" title="The Terrier range.">Nine wheel sizes, one attitude. Every Terrier can be personalised with your name and colours at no extra cost.</PageHero>
      <section className="site-container py-12 md:py-16">
        <div role="group" aria-label="Filter by wheel size" className="mb-10 flex flex-wrap gap-3 border-b border-border pb-8">
          <Button variant="ghost" type="button" aria-pressed={!size} className={chip(!size)} onClick={() => void navigate({ search: {} })}>All sizes</Button>
          {products.map((p) => (
            <Button variant="ghost" key={p.slug} type="button" aria-pressed={size === p.slug} className={chip(size === p.slug)} onClick={() => void navigate({ search: { size: p.slug } })}>{p.size}</Button>
          ))}
        </div>
        <p className="eyebrow mb-6">{list.length} model{list.length === 1 ? "" : "s"} · all available</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>
    </>
  );
}
