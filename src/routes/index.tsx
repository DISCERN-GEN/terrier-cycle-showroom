import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import hero from "@/assets/showroom-display.png.asset.json";
import workshop from "@/assets/randburg-workshop.jpg.asset.json";
import gear from "@/assets/roadmap-auto-shift.jpg.asset.json";
import teaser from "@/assets/studio-configurator-teaser.png.asset.json";
import { products, MSG, COMPANY, waLink } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";
import { AskForFitButton } from "@/components/site/ChatWidget";
import { ProductCard } from "@/components/site/ProductCard";
import { DesignTeaser } from "@/components/site/DesignTeaser";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "Terrier 29 Performance MTB and Terrier Bicycles | VaVa Voom Cycles",
      "Meet the South African Terrier 29 full-suspension performance MTB and explore nine established Terrier bicycle wheel sizes.",
      hero.url,
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img
          src={hero.url}
          alt="VaVa Voom Cycles showroom"
          fetchPriority="high"
          width={1672}
          height={941}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/78 to-background/35" />
        <div className="site-container grid min-h-[min(760px,82svh)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] md:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow text-primary">VaVa Voom Cycles · Terrier Performance</p>
            <p className="mt-5 inline-flex items-center gap-2 border border-primary/60 bg-background/70 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-primary">
              Production milestone · QC completed
            </p>
            <h1 className="mt-6 text-5xl font-black uppercase leading-[0.98] md:text-7xl lg:text-8xl">
              Meet the
              <br />
              <span className="text-primary">Terrier 29.</span>
            </h1>
            <p className="mt-7 max-w-xl text-xl font-semibold md:text-2xl">
              A new performance chapter. Engineered in South Africa.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              A 29-inch, full-suspension MTB developed around purposeful engineering, considered
              weight and real-world testing. VaVa Voom Cycles reports that the first
              production-ready unit has completed its testing and quality-control milestone.
            </p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button asChild className="h-12 rounded-sm px-6 text-xs font-bold uppercase">
                <Link to="/terrier-29">
                  Explore the Terrier 29 <ArrowRight />
                </Link>
              </Button>
              <WhatsAppButton message={MSG.performance29} variant="outline">
                Enquire about the 29
              </WhatsAppButton>
            </div>
            <p className="mt-7 text-xs text-muted-foreground">
              Pricing and ordering details are confirmed directly with VaVa Voom Cycles.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:max-w-md lg:justify-self-end">
            {[
              ["11.6 kg", "Complete bicycle weight"],
              ["29″", "Wheel platform"],
              ["Carbon fibre", "Rims and handlebar"],
              ["Electronic", "Gear shifting"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="border border-border/80 bg-background/85 p-4 backdrop-blur-sm sm:p-5"
              >
                <p className="font-display text-xl font-black uppercase text-primary sm:text-2xl">
                  {value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{label}</p>
              </div>
            ))}
            <div className="col-span-2 border-l-2 border-primary bg-background/80 px-5 py-4 backdrop-blur-sm">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Road-tested
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Two completed 500 km return-trip cycles.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="site-container grid gap-8 py-12 md:grid-cols-3 md:gap-12 md:py-16">
          <div>
            <p className="eyebrow">Frame development</p>
            <h2 className="mt-3 text-xl font-bold uppercase">Hydroformed aluminium.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A thin-shell frame developed through simulation and physical stress testing, with
              reinforcement targeted at identified critical areas.
            </p>
          </div>
          <div>
            <p className="eyebrow">Ride platform</p>
            <h2 className="mt-3 text-xl font-bold uppercase">Full suspension.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A 29-inch platform with a complete bicycle weight of 11.6 kg.
            </p>
          </div>
          <div>
            <p className="eyebrow">Integrated systems</p>
            <h2 className="mt-3 text-xl font-bold uppercase">Electronic shifting.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Electronic gear shifting, a compact lithium battery pack and a dedicated charging
              port.
            </p>
          </div>
        </div>
      </section>

      <section className="site-container py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <p className="eyebrow">The Terrier catalogue</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold uppercase md:text-4xl">
              Find your Terrier.
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Explore the full range of nine established wheel sizes, from first rides through to
              the 27.5-inch MTB.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <AskForFitButton />
            <Link
              to="/range"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary"
            >
              View the range <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div
          role="region"
          aria-label="Terrier bicycle catalogue carousel"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-color:var(--color-primary)_var(--color-muted)]"
        >
          {products.map((p) => (
            <div key={p.slug} className="w-[min(82vw,340px)] shrink-0 snap-start">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">Swipe or scroll to explore the models.</p>
          <Link
            to="/range"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary"
          >
            See all nine sizes <ChevronRight className="size-4" />
          </Link>
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Name decals, Charcoal Black or Arctic White base colour and a custom accent are{" "}
          <strong className="text-foreground">free</strong> on every youth-range Terrier. Optional
          upgrades are priced separately.
        </p>
      </section>

      <section className="border-y border-border bg-card">
        <div className="site-container py-16 md:py-24">
          <DesignTeaser />
        </div>
      </section>

      <section className="site-container grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <img
          src={workshop.url}
          alt="The VaVa Voom workshop in Randburg"
          loading="lazy"
          width={2048}
          height={1152}
          className="w-full border border-border"
        />
        <div>
          <p className="eyebrow">Proudly South African</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">Built in Randburg.</h2>
          <p className="mt-4 text-muted-foreground">
            VaVa Voom Cycles is a South African company with its factory in{" "}
            {COMPANY.factory.split(",")[0]} and its office in {COMPANY.office}. We are building a
            bicycle brand South Africans can be proud of — with local talent, practical engineering
            and the ambition to keep improving.
          </p>
          <div className="mt-8 grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Philosophy</p>
              <p className="mt-3 font-display text-lg font-bold">Understated design.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Good engineering solves real problems and improves the ride.
              </p>
            </div>
            <div>
              <p className="eyebrow">Practice</p>
              <p className="mt-3 font-display text-lg font-bold">Purposeful work.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Thoughtful design, testing and refinement — not marketing claims.
              </p>
            </div>
          </div>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Engineering & about <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="site-container py-16 md:py-24">
          <p className="eyebrow">Innovation in progress</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
            Always moving forward.
          </h2>
          <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2">
            <article className="border border-border bg-background">
              <img
                src={gear.url}
                alt="Mechanical automatic gear-change concept blueprint"
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <div className="p-6">
                <p className="eyebrow">In development</p>
                <h3 className="mt-4 text-xl font-bold">Mechanical automatic gear-change</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Exploring automatic gear selection while keeping full rider override.
                </p>
              </div>
            </article>
            <article className="border border-border bg-background">
              <img
                src={teaser.url}
                alt="Preview of the upcoming Design Your Terrier studio"
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <div className="p-6">
                <p className="eyebrow">Coming soon</p>
                <h3 className="mt-4 text-xl font-bold">Design Your Terrier studio</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  An interactive design and personalisation studio is in development.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="site-container grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div className="border-t border-border pt-8">
          <p className="eyebrow">Retail & wholesale</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">Stock the Terrier.</h2>
          <p className="mt-3 text-muted-foreground">
            Bicycle shops, resellers and retail partners — contact us for a quotation.
          </p>
          <Link
            to="/wholesale"
            className="mt-6 inline-block bg-arctic px-5 py-3 text-sm font-bold uppercase tracking-wider text-arctic-foreground"
          >
            Wholesale enquiry
          </Link>
        </div>
        <div className="border-t border-border pt-8">
          <p className="eyebrow">Regional agents</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">Represent VaVa Voom.</h2>
          <p className="mt-3 text-muted-foreground">
            Interested in representing the brand in your area? Tell us about yourself.
          </p>
          <Link
            to="/become-an-agent"
            className="mt-6 inline-block bg-arctic px-5 py-3 text-sm font-bold uppercase tracking-wider text-arctic-foreground"
          >
            Apply to be an agent
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="site-container flex flex-wrap items-center justify-between gap-8 py-12 md:py-16">
          <div>
            <p className="font-display text-2xl font-black uppercase md:text-3xl">
              Talk to us on WhatsApp.
            </p>
            <p className="mt-3 text-sm">
              {COMPANY.phone} · {COMPANY.email}
            </p>
          </div>
          <Button
            asChild
            variant="secondary"
            className="h-12 rounded-sm px-6 text-xs font-bold uppercase"
          >
            <a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer">
              Contact VaVa Voom
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
