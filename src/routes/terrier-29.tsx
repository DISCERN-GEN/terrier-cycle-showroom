import { ColourOptions } from "@/components/site/ColourOptions";
import { images } from "@/lib/showroom-images";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MSG } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

const specifications = [
  ["Platform", '29" full-suspension MTB'],
  ["Frame and chassis", "Hydroformed aluminium"],
  ["Finish", "White powder-coated frame with red sprayed PVC decals"],
  ["Rims", "Carbon fibre"],
  ["Handlebar", "Carbon fibre"],
  ["Gear shifting", "Electronic shifting"],
  ["Power", "Compact lithium battery pack"],
  ["Charging", "Dedicated charging port"],
  ["Suspension", "Full suspension"],
  ["Complete bicycle weight", "11.6 kg"],
] as const;

export const Route = createFileRoute("/terrier-29")({
  head: () =>
    pageHead(
      "/terrier-29",
      "Terrier 29 Performance MTB — VaVa Voom Cycles",
      "Discover the Terrier 29: hydroformed aluminium, carbon-fibre components, electronic shifting, full suspension and an 11.6 kg complete bicycle weight.",
      images.performance29,
    ),
  component: Terrier29Page,
});

function Terrier29Page() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border bg-card">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:48px_48px]"
        />
        <div className="site-container py-12 md:py-20">
          <Link to="/" className="eyebrow inline-flex items-center gap-2 hover:text-foreground">
            <ArrowLeft className="size-3" /> Back to home
          </Link>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="eyebrow text-primary">Terrier Performance · 29-inch platform</p>
              <p className="mt-5 inline-flex border border-primary/60 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-primary">
                First production-ready unit · testing and QC milestone completed
              </p>
              <h1 className="mt-6 text-5xl font-black uppercase leading-[0.95] md:text-7xl lg:text-8xl">
                Terrier
                <br />
                <span className="text-primary">29.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-xl font-semibold md:text-2xl">
                Performance engineering, built around the ride.
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                The Terrier 29 marks a new chapter for VaVa Voom Cycles: a full-suspension 29-inch
                MTB developed through simulation, physical testing and purposeful component choices.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <ColourOptions />
                <p className="font-bold">From R3,890</p>
                <WhatsAppButton message={MSG.performance29}>
                  Enquire about the Terrier 29
                </WhatsAppButton>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary"
                >
                  Our engineering approach <ArrowRight className="size-4" />
                </Link>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                Pricing, availability and ordering details are supplied directly by VaVa Voom
                Cycles.
              </p>
            </div>
            <div className="relative border border-border bg-background p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Complete bicycle weight
              </p>
              <p className="mt-3 font-display text-7xl font-black tracking-tight md:text-8xl">
                11.6<span className="ml-2 text-3xl text-primary">kg</span>
              </p>
              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-display text-2xl font-bold">29″</p>
                  <p className="mt-1 text-xs text-muted-foreground">Wheel platform</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold">2 × 500</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    km return-trip cycles completed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <figure className="site-container py-8">
        <img src={images.performance29} alt="Terrier 29 full-suspension mountain bike design visualisation" width={1672} height={760} loading="lazy" className="h-auto w-full object-contain" />
        <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative design visualisation.</figcaption>
      </figure>
      {images.engineeringDetail && <figure className="site-container pb-8"><img src={images.engineeringDetail} alt="Terrier 29 rear suspension and frame linkage detail" loading="lazy" className="w-full" /></figure>}
      <div className="site-container pb-8"><Link to="/range/$size" params={{size:"27-5"}} className="font-semibold underline">Explore the more affordable 27.5″ full-suspension MTB →</Link></div>
      <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Engineering the frame</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
            Reinforcement where it matters.
          </h2>
        </div>
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p>
            The frame development process combined thousands of simulations across different
            conditions and scenarios with physical stress testing of the thin-shell, hollow frame
            architecture.
          </p>
          <p>
            Simulation and test observations were used to identify vulnerable areas. Internal
            honeycomb reinforcement was then applied selectively at critical locations rather than
            adding material indiscriminately throughout the frame.
          </p>
          <p>
            The objective was a considered balance between structural support and weight, guided by
            engineering analysis and practical testing.
          </p>
          <div className="border-l-2 border-primary py-2 pl-5 text-sm text-foreground">
            This describes the development method and the testing completed to date. It is not a
            claim of independent certification or a published fatigue-life rating.
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="site-container py-16 md:py-24">
          <p className="eyebrow">Specification</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
            The build, at a glance.
          </h2>
          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {specifications.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4 border-b border-border py-4"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {label}
                </p>
                <p className="text-sm font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">Testing and quality control</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
            Tested beyond the workshop.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            The first production-ready unit completed two 500 km return-trip cycles — 1,000 km of
            accumulated return-trip testing — as part of the development and quality-control work
            reported by VaVa Voom Cycles.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The completed bicycle weighs 11.6 kg. The testing milestone and measured weight are
            stated as recorded by the manufacturer; detailed test protocols and independent
            certification are not being represented here.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [
              "01",
              "Simulation",
              "Thousands of scenarios used to explore frame behaviour across conditions.",
            ],
            [
              "02",
              "Stress testing",
              "Physical testing used alongside simulation to investigate vulnerable areas.",
            ],
            [
              "03",
              "Targeted refinement",
              "Internal reinforcement introduced selectively at critical locations.",
            ],
            [
              "04",
              "Road cycles",
              "Two completed 500 km return-trip cycles on the production-ready unit.",
            ],
          ].map(([n, title, description]) => (
            <article key={n} className="border-t border-border pt-5">
              <p className="font-mono text-xs text-primary">{n}</p>
              <h3 className="mt-3 font-display text-lg font-bold uppercase">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted">
        <div className="site-container flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
          <div>
            <p className="font-display text-2xl font-black uppercase md:text-3xl">
              Want to know more?
            </p>
            <p className="mt-3 max-w-xl text-sm">
              Contact VaVa Voom Cycles directly for current pricing, availability and ordering
              information.
            </p>
          </div>
          <WhatsAppButton
            message={MSG.performance29}
            variant="outline"
          >
            Enquire on WhatsApp
          </WhatsAppButton>
        </div>
      </section>
    </>
  );
}
