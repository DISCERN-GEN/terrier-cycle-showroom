import { Link } from "@tanstack/react-router";
import teaser from "@/assets/studio-configurator-teaser.png.asset.json";
import { MSG } from "@/lib/catalogue";
import { WhatsAppButton } from "./WhatsAppButton";
import { StatusBadge } from "./StatusBadge";

export function DesignTeaser({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <StatusBadge status="Coming Soon" />
        <H className="mt-5 text-3xl font-extrabold uppercase md:text-4xl">Design your own Terrier.</H>
        <p className="mt-4 text-lg text-primary">Your bicycle. Your colours. Your name.</p>
        <p className="mt-5 text-muted-foreground">We are building an interactive design studio where riders will be able to shape their Terrier: choose a size, pick a base colour, mix an accent colour, add their own name, and see the result before they enquire. It is currently in development.</p>
        <div className="mt-6 border-l-2 border-primary pl-5">
          <p className="text-sm font-medium leading-relaxed">You don't have to wait until we finish the interactive builder studio. If you want to design and personalise your bike today, send us a WhatsApp for a design catalogue.</p>
        </div>
        <div className="mt-8 flex flex-col items-start gap-4">
          <WhatsAppButton message={MSG.designCatalogue}>Request a design catalogue</WhatsAppButton>
          <WhatsAppButton message={MSG.studio} variant="outline">Register interest in the studio</WhatsAppButton>
        </div>
        <Link to="/range" className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-primary">View the Terrier Catalogue</Link>
      </div>
      <figure className="border border-border">
        <img src={teaser.url} alt="Preview artwork of the upcoming Design Your Terrier studio" loading="lazy" width={1672} height={941} className="w-full" />
        <figcaption className="border-t border-border p-4 text-xs text-muted-foreground">Studio preview artwork · not yet interactive</figcaption>
      </figure>
    </div>
  );
}
