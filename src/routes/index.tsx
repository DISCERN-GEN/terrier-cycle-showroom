import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/showroom-display.png.asset.json";
import workshop from "@/assets/randburg-workshop.jpg.asset.json";
import t29 from "@/assets/roadmap-terrier-29.jpg.asset.json";
import gear from "@/assets/roadmap-auto-shift.jpg.asset.json";
import teaser from "@/assets/studio-configurator-teaser.png.asset.json";
import { products, MSG, COMPANY } from "@/lib/catalogue";
import { pageMeta } from "@/lib/seo";
import { ProductCard } from "@/components/site/ProductCard";
import { DesignTeaser } from "@/components/site/DesignTeaser";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("VaVa Voom Cycles — Terrier. Never Back Down.", "Proudly South African Terrier bicycles from 12\" to the 27.5\" flagship. Engineered here. Built for what's next.") }),
  component: Index,
});

const featured = ["12", "16", "20", "24", "26", "27-5"];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={hero.url} alt="Terrier mountain bike on display in the VaVa Voom showroom" fetchPriority="high" width={1672} height={941} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/70 to-background/10" />
        <div className="site-container flex min-h-[min(700px,76svh)] flex-col justify-center py-12 md:py-20">
          <p className="font-display text-xl font-bold uppercase text-primary md:text-2xl">VaVa Voom Cycles · Terrier</p>
          <h1 className="mt-5 max-w-2xl text-5xl font-black uppercase leading-[1.04] md:text-7xl lg:text-8xl">Never<br />back down.</h1>
          <p className="mt-7 max-w-lg text-lg font-semibold md:text-xl">Engineered here. Built for what's next.</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">A proudly South African bicycle brand bringing purposeful engineering, personal design, and a new generation of cycling to riders.</p>
          <div className="mt-8 flex flex-col items-start gap-5 md:mt-10">
            <Button asChild className="h-auto min-h-12 max-w-full whitespace-normal rounded-sm px-6 py-3 text-left text-xs font-bold uppercase md:text-sm"><Link to="/range">Explore the Terrier Range <ArrowRight /></Link></Button>
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
              <Link to="/design-your-terrier" className="text-xs font-semibold text-foreground/85 underline decoration-border underline-offset-8 transition-colors hover:text-primary">Design Your Bicycle — Coming Soon</Link>
              <Link to="/wholesale" className="text-xs font-semibold text-foreground/85 underline decoration-border underline-offset-8 transition-colors hover:text-primary">Become a Retail Partner</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <p className="eyebrow">The Terrier range · 9 sizes</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold uppercase md:text-4xl">From first ride to flagship.</h2>
          </div>
          <Link to="/range" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">All nine sizes <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.filter((p) => featured.includes(p.slug)).map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">Name decals, Charcoal Black or Arctic White base colour and a custom accent are <strong className="text-foreground">free</strong> on every Terrier. Optional upgrades are priced separately.</p>
      </section>

      <section className="border-y border-border bg-card"><div className="site-container py-16 md:py-24"><DesignTeaser /></div></section>

      <section className="site-container grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <img src={workshop.url} alt="The VaVa Voom workshop in Randburg" loading="lazy" width={2048} height={1152} className="w-full border border-border" />
        <div>
          <p className="eyebrow">Proudly South African</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">Built in Randburg.</h2>
          <p className="mt-4 text-muted-foreground">VaVa Voom Cycles is a South African company with its factory in {COMPANY.factory.split(",")[0]} and its office in {COMPANY.office}. We are building a bicycle brand South Africans can be proud of — with local talent, practical engineering and the ambition to keep improving.</p>
          <div className="mt-8 grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
            <div><p className="eyebrow">Philosophy</p><p className="mt-3 font-display text-lg font-bold">Understated design.</p><p className="mt-2 text-sm text-muted-foreground">Good engineering solves real problems and improves the ride.</p></div>
            <div><p className="eyebrow">Practice</p><p className="mt-3 font-display text-lg font-bold">Purposeful work.</p><p className="mt-2 text-sm text-muted-foreground">Thoughtful design, testing and refinement — not marketing claims.</p></div>
          </div>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">Engineering & about <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="site-container py-16 md:py-24">
          <p className="eyebrow">Roadmap</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">What's next.</h2>
          <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3">
            {[
              { img: t29.url, s: "Coming Next" as const, t: "Terrier 29", d: "A fully upgraded, performance-focused competition and professional MTB. Not yet available." },
              { img: gear.url, s: "In Development" as const, t: "Mechanical automatic gear-change", d: "Exploring automatic gear selection while keeping rider override." },
              { img: teaser.url, s: "Coming Soon" as const, t: "Design Your Terrier studio", d: "An interactive design and personalisation studio." },
            ].map((r) => (
              <article key={r.t} className="border border-border bg-background">
                <img src={r.img} alt={r.t} loading="lazy" className="aspect-video w-full object-cover" />
                <div className="p-6"><StatusBadge status={r.s} /><h3 className="mt-4 text-xl font-bold">{r.t}</h3><p className="mt-3 text-sm text-muted-foreground">{r.d}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div className="border-t border-border pt-8">
          <p className="eyebrow">Retail & wholesale</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">Stock the Terrier.</h2>
          <p className="mt-3 text-muted-foreground">Bicycle shops, resellers and retail partners — contact us for a quotation.</p>
          <Link to="/wholesale" className="mt-6 inline-block bg-arctic px-5 py-3 text-sm font-bold uppercase tracking-wider text-arctic-foreground">Wholesale enquiry</Link>
        </div>
        <div className="border-t border-border pt-8">
          <p className="eyebrow">Regional agents</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">Represent VaVa Voom.</h2>
          <p className="mt-3 text-muted-foreground">Interested in representing the brand in your area? Tell us about yourself.</p>
          <Link to="/become-an-agent" className="mt-6 inline-block bg-arctic px-5 py-3 text-sm font-bold uppercase tracking-wider text-arctic-foreground">Apply to be an agent</Link>
        </div>
      </section>

      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="site-container flex flex-wrap items-center justify-between gap-8 py-12 md:py-16">
          <div><p className="font-display text-2xl font-black uppercase md:text-3xl">Talk to us on WhatsApp.</p><p className="mt-3 text-sm">{COMPANY.phone} · {COMPANY.email}</p></div>
          <Button asChild variant="secondary" className="h-12 rounded-sm px-6 text-xs font-bold uppercase"><a href={`https://wa.me/27722877798?text=${encodeURIComponent(MSG.general)}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></Button>
        </div>
      </section>
    </>
  );
}
