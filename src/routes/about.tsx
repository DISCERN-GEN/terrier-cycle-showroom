import { createFileRoute } from "@tanstack/react-router";
import workshop from "@/assets/randburg-workshop.jpg.asset.json";
import t29 from "@/assets/roadmap-terrier-29.jpg.asset.json";
import gear from "@/assets/roadmap-auto-shift.jpg.asset.json";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: pageMeta("About & Engineering — VaVa Voom Cycles", "A proudly South African bicycle company: Randburg factory, engineering philosophy and innovation roadmap.") }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About VaVa Voom · Engineering" title="Understated design. Serious engineering.">Purpose-driven engineering. Personal design. A bicycle that feels like yours.</PageHero>
      <section className="site-container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <img src={workshop.url} alt="The VaVa Voom factory floor in Randburg" fetchPriority="high" width={2048} height={1152} className="w-full border border-border" />
        <div>
          <p className="eyebrow">The factory</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">Randburg factory. Willowmore office.</h2>
          <p className="mt-4 text-muted-foreground">VaVa Voom Cycles is a proudly South African company. Our bicycles come out of our factory in Randburg, with our office in Willowmore, Eastern Cape. We want to show what local engineering talent can do — and build a brand South Africans can be proud of.</p>
        </div>
      </section>
      <section id="engineering" className="border-y border-border bg-card">
        <div className="site-container grid gap-10 py-16 md:grid-cols-3 md:py-24">
          {[
            ["Vision", "To establish VaVa Voom Cycles as an internationally competitive bicycle brand recognised for practical innovation, engineering excellence, quality, and forward-thinking bicycle technology."],
            ["Mission", "To design, develop, and deliver bicycles and cycling technologies that combine purpose-driven engineering, quality, accessibility, and continuous innovation — challenging conventional thinking where meaningful improvements can be made."],
            ["Engineering philosophy", "Good engineering should solve real problems and improve the experience. We focus on thoughtful design, practical development, testing, refinement, and purposeful innovation."],
          ].map(([t, d]) => <div key={t} className="border-t border-border pt-6"><p className="eyebrow">{t}</p><p className="mt-5 text-sm leading-relaxed text-muted-foreground">{d}</p></div>)}
        </div>
      </section>
      <section id="roadmap" className="site-container py-16 md:py-24">
        <p className="eyebrow">Innovation roadmap</p>
        <h2 className="mt-4 text-3xl font-extrabold uppercase md:text-4xl">Built for what's next.</h2>
        <div className="mt-12 space-y-16">
          <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <img src={t29.url} alt="Terrier 29 concept blueprint" loading="lazy" width={1365} height={768} className="w-full border border-border" />
            <div><StatusBadge status="Coming Next" /><h3 className="mt-3 text-2xl font-bold">Terrier 29</h3><p className="mt-2 text-muted-foreground">Our next model: a fully upgraded, performance-focused competition and professional MTB. It is not available to purchase yet, and specifications, prices and dates are still to be announced.</p></div>
          </article>
          <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <img src={gear.url} alt="Mechanical automatic gear-change concept blueprint" loading="lazy" width={1376} height={768} className="w-full border border-border lg:order-2" />
            <div><StatusBadge status="In Development" /><h3 className="mt-3 text-2xl font-bold">Mechanical automatic gear-change</h3><p className="mt-2 text-muted-foreground">A project exploring automatic gear selection while keeping full rider override. The mechanism and drawings are confidential while development continues.</p></div>
          </article>
          <article className="border-t border-border pt-8"><StatusBadge status="Available" /><h3 className="mt-4 text-xl font-bold">1x12 drivetrain</h3><p className="mt-3 max-w-2xl text-sm text-muted-foreground">A 12-speed (1x12) drivetrain is already standard on the Terrier 27.5. Further drivetrain development may be explored.</p></article>
        </div>
      </section>
    </>
  );
}
