import { images } from "@/lib/showroom-images";
import { LowriderSection } from "@/components/site/Lowrider";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Ruler } from "lucide-react";
import { getProduct, products } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";
import { ProductCard } from "@/components/site/ProductCard";
import { AskForFitButton } from "@/components/site/ChatWidget";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";

const categories = {
  kids: "Kids’ BMX",
  junior: "Junior & everyday MTB",
  performance: "Performance MTB",
  lowriders: "Something Different",
} as const;
type Category = keyof typeof categories;

export const Route = createFileRoute("/range/")({
  validateSearch: (search: Record<string, unknown>): { size?: string | undefined; category?: Category | undefined } => {
    const product = typeof search["size"] === "string" ? getProduct(search["size"]) : undefined;
    const category = search["category"];
    const size = product?.slug;
    return typeof category === "string" && Object.hasOwn(categories, category)
      ? { category: category as Category, size }
      : { size };
  },
  head: () =>
    pageHead(
      "/range",
      "Terrier Bicycle Catalogue | BMX, MTB and Lowriders | VaVa Voom Cycles",
      "Explore South African Terrier BMX, junior MTB, full-suspension performance bikes and Lowrider cruisers.",
      images.range,
    ),
  component: RangePage,
});

function RangePage() {
  const { size, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const group = products.filter((p) => {
    if (category === "kids") return p.wheel <= 16;
    if (category === "junior") return p.wheel >= 18 && p.wheel <= 26;
    if (category === "performance") return p.flagship;
    return true;
  });
  const selected = group.find((p) => p.slug === size);
  const list = selected ? [selected] : group;
  const options = [{ slug: "", size: "All sizes" }, ...group];

  return (
    <>
      <PageHero eyebrow="Terrier catalogue" title="The Terrier range.">
        Find your first BMX, an everyday mountain bike, a full-suspension competition bike or a
        Lowrider cruiser.
      </PageHero>
      <nav aria-label="Bike categories" className="race-stripe site-container flex flex-wrap gap-2 py-6">
        <Link
          to="/range"
          search={{}}
          aria-current={!category && !size ? "page" : undefined}
          className="category-link"
        >
          All bikes
        </Link>
        {Object.entries(categories).map(([key, label]) => (
          <Link
            key={key}
            to="/range"
            search={{ category: key as Category }}
            aria-current={category === key ? "page" : undefined}
            className="category-link"
          >
            {label}
          </Link>
        ))}
      </nav>
      {category !== "lowriders" && (
        <section className="site-container py-8 md:py-12" aria-labelledby="catalogue-models">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-md border border-border bg-muted p-4 sm:p-6">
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
                  onClick={() =>
                    void navigate({ search: { category, size: option.slug || undefined } })
                  }
                >
                  {option.size}
                </Button>
              );
            })}
          </div>
          <h2 id="catalogue-models" className="mb-5 text-xl font-bold" aria-live="polite">
            {selected
              ? `${selected.size} Terrier`
              : category
                ? categories[category]
                : "BMX and mountain bikes"}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          {!selected && (!category || category === "performance") && (
            <Link
              to="/terrier-29"
              className="mt-8 flex items-center justify-between gap-4 border-y py-5 font-bold"
            >
              <span>Terrier 29 · Lightweight full-suspension MTB</span>
              <span aria-hidden>↗</span>
            </Link>
          )}
        </section>
      )}
      {!selected && (!category || category === "lowriders") && <LowriderSection />}
    </>
  );
}
