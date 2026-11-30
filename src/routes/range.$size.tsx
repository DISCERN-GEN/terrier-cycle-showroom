import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";
import emblem from "@/assets/vavavoom-bulldog-emblem.png.asset.json";
import { baseEquipment, formatRand, getProduct, MSG, upgradesFor } from "@/lib/catalogue";
import { pageMeta } from "@/lib/seo";
import { StatusBadge } from "@/components/site/StatusBadge";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/range/$size")({
  loader: ({ params }) => {
    const p = getProduct(params.size);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    if (!p) return { meta: [{ title: "Terrier not found — VaVa Voom Cycles" }, { name: "robots", content: "noindex" }] };
    return { meta: pageMeta(`Terrier ${p.size} — ${formatRand(p.basePrice)} | VaVa Voom Cycles`, `${p.name}: ${p.description}`) };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center"><h1 className="text-4xl font-extrabold uppercase">Size not found</h1><Link to="/range" className="mt-6 inline-block text-primary underline">Back to the range</Link></div>
  ),
  errorComponent: () => <div className="mx-auto max-w-3xl px-4 py-24 text-center"><h1 className="text-3xl font-bold">This page didn't load</h1><Link to="/range" className="mt-6 inline-block text-primary underline">Back to the range</Link></div>,
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const p = getProduct(slug);
  if (!p) return null;
  const upgrades = upgradesFor(p);
  return (
    <>
      <section className="border-b border-border">
        <div className="site-container grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="overflow-hidden rounded-sm bg-arctic"><img src={p.image} alt={`Terrier ${p.size} bicycle`} fetchPriority="high" width={1200} height={800} className="aspect-[3/2] w-full object-contain" /></div>
          <div className="flex flex-col justify-center">
            <Link to="/range" className="eyebrow hover:text-foreground">← Terrier range</Link>
            <div className="mt-4 flex items-center gap-3"><img src={emblem.url} alt="" className="h-7 w-auto" /><StatusBadge status={p.status} /></div>
            <h1 className="mt-5 text-4xl font-black uppercase md:text-5xl">{p.name}</h1>
            <p className="eyebrow mt-2">{p.size} wheel · {p.stage}{p.flagship ? " · Flagship" : ""}</p>
            <p className="mt-5 text-muted-foreground">{p.description}</p>
            <div className="mt-6 border-t border-border pt-5">
              <p className="eyebrow">{p.flagship ? "Price — all upgrades included" : "Base model price"}</p>
              <p className="mt-2 font-display text-4xl font-black">{formatRand(p.basePrice)}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Retail price in South African Rand. Prices may change — confirm with us on WhatsApp before ordering. No orders are placed on this website.</p>
            </div>
            <WhatsAppButton message={MSG.product(p.size)} className="mt-6 w-full sm:w-fit">Enquire about the Terrier {p.size}</WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="border-t-2 border-primary pt-8">
          <p className="eyebrow !text-primary">Included in base model</p>
          <h2 className="mt-2 text-2xl font-extrabold uppercase">Standard at {formatRand(p.basePrice)}</h2>
          <ul className="mt-5 space-y-3">
            {baseEquipment(p).map((e) => <li key={e} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{e}</li>)}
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
        <div className="border-t border-border pt-8">
          <p className="eyebrow">Optional upgrades · price list</p>
          {p.flagship ? (
            <><h2 className="mt-2 text-2xl font-extrabold uppercase">Everything's included.</h2><p className="mt-4 text-muted-foreground">The 27.5" flagship comes with every upgrade as standard, so there are no paid upgrades to add.</p></>
          ) : (
            <>
              <h2 className="mt-2 text-2xl font-extrabold uppercase">Priced separately</h2>
              {p.wheel <= 16 && <p className="mt-2 text-sm text-primary">50% off upgrade prices on 12", 14" and 16".</p>}
              <ul className="mt-5 divide-y divide-border">
                {upgrades.map((u) => (
                  <li key={u.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 py-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[0.62rem] uppercase tracking-widest text-muted-foreground"><Plus className="mr-1 inline size-3" aria-hidden />Optional upgrade</p>
                      <p className="font-semibold">{u.name}</p>
                      {u.note && <p className="text-xs text-muted-foreground">{u.note}</p>}
                    </div>
                    <p className="max-w-24 text-right font-display text-sm font-bold sm:max-w-none sm:text-base">{u.price === null ? "Price on request" : formatRand(u.price)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">Forks are alternatives to each other, as are disc and hydraulic disc brakes. Ask us on WhatsApp to add upgrades.</p>
            </>
          )}
        </div>
      </section>

      <section className="site-container pb-16 md:pb-24">
        <div className="border-l-2 border-primary py-2 pl-6">
          <p className="font-semibold">Want to design and personalise your bike today? WhatsApp us for a design catalogue.</p>
          <Link to="/design-your-terrier" className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-primary">About the upcoming design studio</Link>
        </div>
      </section>
    </>
  );
}
