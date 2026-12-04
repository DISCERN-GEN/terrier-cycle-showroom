import { images } from "@/lib/showroom-images";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "/about",
      "About & Engineering — VaVa Voom Cycles",
      "A proudly South African bicycle company: Randburg factory, engineering philosophy, the Terrier 29 performance MTB and future bicycle technology.",
    ),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About VaVa Voom · Engineering"
        title="Understated design. Serious engineering."
      >
        Purpose-driven engineering. Personal design. A bicycle that feels like yours.
      </PageHero>

      <section className="site-container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <img
          src={images.workshop}
          alt="The VaVa Voom factory floor in Randburg"
          fetchPriority="high"
          width={2048}
          height={1152}
          className="w-full border border-border"
        />
        <div>
          <p className="eyebrow">The factory</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">
            Randburg factory. Willowmore office.
          </h2>
          <p className="mt-4 text-muted-foreground">
            VaVa Voom Cycles is a proudly South African company. Our bicycles come out of our
            factory in Randburg, with our office in Willowmore, Eastern Cape. We want to show what
            local engineering talent can do — and build a brand South Africans can be proud of.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Our approach is practical: understand the problem, design with purpose, test, refine and
            keep improving.
          </p>
        </div>
      </section>

      <section className="site-container py-10">
        <h2 className="sport-heading text-3xl">The dogs behind Terrier</h2>
        <p className="mt-3 max-w-2xl">The founder’s two pitbulls inspired the TERRIER name and the compact, muscular silhouette of the performance frame.</p>
        {images.brandStory && <img src={images.brandStory} alt="The two dogs that inspired Terrier Cycles" loading="lazy" className="mt-5 w-full max-w-2xl" />}
      </section>
      <section className="border-y border-border bg-card">
        <div className="site-container grid gap-10 py-16 md:grid-cols-3 md:py-24">
          {[
            [
              "Vision",
              "To establish VaVa Voom Cycles as an internationally competitive bicycle brand recognised for practical innovation, engineering excellence, quality, and forward-thinking bicycle technology.",
            ],
            [
              "Mission",
              "To design, develop, and deliver bicycles and cycling technologies that combine purpose-driven engineering, quality, accessibility, and continuous innovation — challenging conventional thinking where meaningful improvements can be made.",
            ],
            [
              "Engineering philosophy",
              "Good engineering should solve real problems and improve the experience. We focus on thoughtful design, practical development, testing, refinement, and purposeful innovation.",
            ],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-border pt-6">
              <p className="eyebrow">{t}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="engineering"
        className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr]"
      >
        <div>
          <p className="eyebrow">Engineering milestone</p>
          <p className="inline-flex border border-primary/60 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-primary">
            Production-ready milestone · QC completed
          </p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
            Terrier 29 Performance MTB.
          </h2>
          <p className="mt-4 text-muted-foreground">
            The first production-ready 29-inch performance MTB has completed its reported testing
            and quality-control milestone.
          </p>
          <Link
            to="/terrier-29"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Explore the Terrier 29 <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p>
            The frame development process combined thousands of simulations across different
            conditions and scenarios with physical stress testing of a thin-shell, hollow frame
            architecture.
          </p>
          <p>
            Simulation and test observations were used to identify vulnerable areas. Internal
            honeycomb reinforcement was applied selectively at critical locations, rather than
            adding material indiscriminately throughout the frame.
          </p>
          <p>
            The completed bicycle weighs 11.6 kg and has completed two 500 km return-trip cycles.
            Its specification includes hydroformed aluminium, carbon-fibre rims and handlebar, full
            suspension and electronic shifting.
          </p>
          <p className="border-l-2 border-primary py-2 pl-5 text-sm text-foreground">
            We distinguish measured product details and completed test work from independent
            certification, fatigue-life ratings or claims that have not been established.
          </p>
        </div>
      </section>

      <section id="roadmap" className="border-y border-border bg-card">
        <div className="site-container py-16 md:py-24">
          <p className="eyebrow">Innovation roadmap</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">
            Built for what's next.
          </h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <article className="border-t border-border pt-6">
              <StatusBadge status="In Development" />
              <h3 className="mt-4 text-2xl font-bold">Mechanical automatic gear-change</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A project exploring automatic gear selection while retaining full rider override.
                The mechanism and drawings remain confidential while development continues.
              </p>
            </article>
            <article className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr]">
              <img
                src={images.innovation}
                alt="Mechanical automatic gear-change concept blueprint"
                loading="lazy"
                width={1376}
                height={768}
                className="h-full w-full border border-border object-cover"
              />
              <div>
                <StatusBadge status="Available" />
                <h3 className="mt-4 text-xl font-bold">1x12 drivetrain</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A 12-speed (1x12) drivetrain is already standard on the Terrier 27.5 youth-range
                  flagship.
                </p>
                <Link
                  to="/range/$size"
                  params={{ size: "27-5" }}
                  className="mt-4 inline-block text-sm underline underline-offset-4 hover:text-primary"
                >
                  View Terrier 27.5
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
