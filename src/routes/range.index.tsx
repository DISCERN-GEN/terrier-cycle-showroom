import { createFileRoute } from "@tanstack/react-router";
import { Ruler } from "lucide-react";
import hero from "@/assets/showroom-display.png.asset.json";
import { getProduct, products } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";
import { ProductCard } from "@/components/site/ProductCard";
import { AskForFitButton } from "@/components/site/ChatWidget";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/range/")({
  validateSearch: (search: Record<string, unknown>): { size?: string } => {
    const product = typeof search["size"] === "string" ? getProduct(search["size"]) : undefined;
    return product ? { size: product.slug } : {};
  },
  head: () =>
    pageHead(
      "/range",
      "Terrier Bicycle Catalogue | 12″ to 27.5″ | VaVa Voom Cycles",
      "Compare nine Terrier bicycles in South Africa, from kids’ BMX bikes with training wheels to hardtails and the 27.5-inch full-suspension competition MTB.",
      hero.url,
    ),
  component: RangePage,
});

function RangePage() {
  const { size } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = size ? getProduct(size) : undefined;
  const list = selected ? [selected] : products;
  const options = [{ slug: "", size: "All sizes" }, ...products];

  return (
    <>
      <PageHero eyebrow="Terrier catalogue" title="The Terrier range.">
        Nine wheel sizes, from kids’ BMX bikes with training wheels to the 27.5″ full-suspension
        competition MTB. Compare retail prices, specs and upgrade options.
      </PageHero>
      <section className="site-container py-8 md:py-12" aria-labelledby="catalogue-models">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-primary/5 p-4 sm:p-6">
          <div className="flex items-start gap-3">
            <Ruler aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-display text-lg font-bold">
                Between sizes or shopping on a budget?
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Compare plausible fits and check what a smaller bike would mean for room to grow.
              </p>
            </div>
          </div>
          <AskForFitButton />
        </div>
        <div
          role="group"
          aria-label="Filter by wheel size"
          className="mb-6 flex flex-wrap gap-2 border-b pb-6"
        >
          {options.map((option) => {
            const active = (selected?.slug ?? "") === option.slug;
            return (
              <Button
                key={option.slug}
                type="button"
                variant={active ? "default" : "outline"}
                aria-pressed={active}
                className="h-11 min-w-13 rounded-full px-4 font-mono text-xs"
                onClick={() => void navigate({ search: option.slug ? { size: option.slug } : {} })}
              >
                {option.size}
              </Button>
            );
          })}
        </div>
        <h2 id="catalogue-models" className="mb-5 text-xl font-bold" aria-live="polite">
          {selected ? `${selected.size} Terrier` : "All nine Terrier models"}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {list.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
