import { ColourOptions } from "@/components/site/ColourOptions";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Plus } from "lucide-react";
import { baseEquipment, formatRand, getProduct, getCatalogueModel, getLowrider, MSG, upgradesFor } from "@/lib/catalogue";
import { LowriderDetail } from "@/components/site/Lowrider";
import { pageHead, productHead } from "@/lib/seo";
import { ProductShare } from "@/components/site/ProductShare";
import { AskForFitButton } from "@/components/site/ChatWidget";
import { StatusBadge } from "@/components/site/StatusBadge";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/range/$size")({
  loader: ({ params }) => {
    const p = getCatalogueModel(params.size);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const cruiser = loaderData && getLowrider(loaderData.slug);
    if (cruiser) return pageHead(`/range/${cruiser.slug}`, cruiser.name + " | Terrier Cycles", cruiser.description, cruiser.image);
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    if (!p)
      return {
        meta: [
          { title: "Terrier not found — VaVa Voom Cycles" },
          { name: "robots", content: "noindex" },
        ],
      };
    return productHead(p);
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold uppercase">Size not found</h1>
      <Link to="/range" className="mt-6 inline-block text-primary underline">
        Back to the range
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">This page didn't load</h1>
      <Link to="/range" className="mt-6 inline-block text-primary underline">
        Back to the range
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const cruiser = getLowrider(slug);
  if (cruiser) return <LowriderDetail model={cruiser} />;
  const p = getProduct(slug);
  if (!p) return null;
  const upgrades = upgradesFor(p);
  return (
    <>
      <section className="showroom-surface border-b">
        <div className="site-container pt-6 md:pt-8">
          <Link
            to="/range"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden /> All Terrier bikes
          </Link>
        </div>
        <div className="site-container grid items-center gap-6 pb-10 pt-3 md:pb-16 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
          <div className="overflow-hidden rounded-3xl border border-border bg-arctic">
            <img
              src={p.image}
              alt={`${p.name} bicycle illustration`}
              fetchPriority="high"
              width={1122}
              height={1402}
              className="aspect-[4/5] w-full object-contain"
            />
          </div>
          <div className="rounded-3xl border border-border bg-card/90 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary px-4 py-1 font-display font-black text-primary-foreground">
                {p.size}
              </span>
              <StatusBadge status={p.status} className="rounded-full" />
            </div>
            <h1 className="mt-4 text-4xl font-black uppercase tracking-tight md:text-5xl">
              {p.name}
            </h1>
            <p className="mt-2 text-sm font-semibold text-primary">{p.stage}</p>
            <p className="mt-4 text-muted-foreground">{p.description}</p>
            <div className="mt-6 border-t pt-4">
              <p className="text-sm text-muted-foreground">
                {p.flagship ? "Retail price" : "Base model price"}
              </p>
              <p className="mt-1 font-display text-4xl font-black">{formatRand(p.basePrice)}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Price in South African rand. Confirm price and availability with us on WhatsApp.
              </p>
            </div>
            <ColourOptions />
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <WhatsAppButton message={MSG.product(p.size)} className="min-h-11 !rounded-full">
                Enquire on WhatsApp
              </WhatsAppButton>
              <ProductShare product={p} />
            </div>
            <div className="mt-3">
              <AskForFitButton sizeSlug={p.slug} label="Check the fit" />
            </div>
          </div>
        </div>
      </section>

      <section className="site-container grid items-start gap-5 py-10 md:py-16 lg:grid-cols-2 lg:gap-7">
        <div className="rounded-2xl border border-primary/35 bg-card p-5 sm:p-7">
          <p className="eyebrow !text-primary">Included in base model</p>
          <h2 className="mt-2 text-2xl font-extrabold uppercase">
            Standard at {formatRand(p.basePrice)}
          </h2>
          <ul className="mt-5 space-y-3">
            {baseEquipment(p).map((e) => (
              <li key={e} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-border pt-5">
            <p className="eyebrow">Free personalisation · R0</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Your name, word or nickname in place of the brand decal</li>
              <li>Charcoal Black or Arctic White base colour</li>
              <li>A custom mixed accent colour</li>
            </ul>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 sm:p-7">
          <p className="eyebrow">Optional upgrades · price list</p>
          {p.flagship ? (
            <>
              <h2 className="mt-2 text-2xl font-extrabold uppercase">Flagship equipment</h2>
              <p className="mt-4 text-muted-foreground">
                The listed flagship equipment is included in the retail price.
              </p>
            </>
          ) : (
            <>
              <h2 className="mt-2 text-2xl font-extrabold uppercase">Priced separately</h2>
              {p.wheel <= 16 && (
                <p className="mt-2 text-sm text-primary">
                  50% off upgrade prices on 12", 14" and 16".
                </p>
              )}
              <ul className="mt-5 divide-y divide-border">
                {upgrades.map((u) => (
                  <li
                    key={u.name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 py-4"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[0.62rem] uppercase tracking-widest text-muted-foreground">
                        <Plus className="mr-1 inline size-3" aria-hidden />
                        Optional upgrade
                      </p>
                      <p className="font-semibold">{u.name}</p>
                      {u.note && <p className="text-xs text-muted-foreground">{u.note}</p>}
                    </div>
                    <p className="max-w-24 text-right font-display text-sm font-bold sm:max-w-none sm:text-base">
                      {u.price === null ? "Price on request" : formatRand(u.price)}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Forks are alternatives to each other, as are disc and hydraulic disc brakes. Ask us
                on WhatsApp to add upgrades.
              </p>
            </>
          )}
        </div>
      </section>

      <section className="site-container pb-16 md:pb-24">
        <div className="border-l-2 border-primary py-2 pl-6">
          <p className="font-semibold">
            Personalise your Terrier
          </p>
          <WhatsAppButton message={MSG.designCatalogue} className="my-3">Request the design catalogue</WhatsAppButton>
          <br />
          <Link
            to="/design-your-terrier"
            className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-primary"
          >
            About the upcoming design studio
          </Link>
        </div>
      </section>
    </>
  );
}
