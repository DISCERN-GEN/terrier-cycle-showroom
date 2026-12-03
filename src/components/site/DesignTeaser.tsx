import { images } from "@/lib/showroom-images";
import { Link } from "@tanstack/react-router";
import { MSG } from "@/lib/catalogue";
import { WhatsAppButton } from "./WhatsAppButton";

export function DesignTeaser({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="eyebrow">Personalisation</p>
        <H className="mt-5 text-3xl font-extrabold uppercase md:text-4xl">Personalise your Terrier.</H>
        <p className="mt-4 text-lg text-primary">Your bicycle. Your colours. Your name.</p>
        <p className="mt-5 text-muted-foreground">Choose a name decal, a charcoal or white base and a custom accent at no extra charge on youth-range bikes.</p>
        <div className="mt-6 border-l-2 border-primary pl-5">
          <p className="text-sm font-medium leading-relaxed">Request the design catalogue to plan your build today. The interactive design studio is in development.</p>
        </div>
        <div className="mt-8 flex flex-col items-start gap-4">
          <WhatsAppButton message={MSG.designCatalogue}>Request a design catalogue</WhatsAppButton>
          <WhatsAppButton message={MSG.studio} variant="outline">Register interest in the studio</WhatsAppButton>
        </div>
        <Link to="/range" className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-primary">View the Terrier Catalogue</Link>
      </div>
      <figure className="border border-border">
        <img src={images.designStudio} alt="Preview artwork of the upcoming Design Your Terrier studio" loading="lazy" width={1672} height={941} className="w-full" />
        <figcaption className="border-t border-border p-4 text-xs text-muted-foreground">Studio preview artwork · not yet interactive</figcaption>
      </figure>
    </div>
  );
}
