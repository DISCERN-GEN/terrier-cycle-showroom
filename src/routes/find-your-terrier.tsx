import { createFileRoute, Link } from "@tanstack/react-router";
import { AskForFitButton } from "@/components/site/ChatWidget";
import { PageHero } from "@/components/site/PageHero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/find-your-terrier")({
  head: () =>
    pageHead(
      "/find-your-terrier",
      "Find your Terrier | Bicycle fit guide",
      "Compare Terrier models with your current bicycle, rider measurements and budget.",
    ),
  component: FitGuide,
});

function FitGuide() {
  return (
    <>
      <PageHero eyebrow="Rider fit" title="Find your Terrier.">
        Start with the rider and the bike they feel comfortable on today.
      </PageHero>
      <section className="site-container py-10">
        <h2 className="sport-heading text-2xl">Check your fit</h2>
        <p className="my-4 max-w-2xl">
          Have your height, barefoot inseam and current wheel size handy. Tell Terrier Assist how
          the bike fits, where you ride and what you’d like to spend. If two sizes seem plausible,
          it can explain the trade-offs and help you arrange a fit check.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <AskForFitButton label="Talk to Terrier Assist" />
          <Link to="/range" className="underline">
            Browse the bikes
          </Link>
        </div>
      </section>
    </>
  );
}
