import { ColourOptions } from "@/components/site/ColourOptions";
import { Link } from "@tanstack/react-router";
import { lowriderMessage, lowriderRange, lowriders } from "@/lib/catalogue";
import { ProductShare } from "./ProductShare";
import { WhatsAppButton } from "./WhatsAppButton";
import { AskForFitButton } from "./ChatWidget";

export function LowriderSection() {
  return (
    <section
      id="something-different"
      aria-labelledby="lowrider-range"
      className="site-container scroll-mt-24 border-t py-12"
    >
      <p className="eyebrow">Stretch choppers &amp; upright cruisers</p>
      <h2 id="lowrider-range" className="sport-heading mt-3 text-4xl">
        Something Different
      </h2>
      <p className="mt-3">
        Lowrider range from {`R${lowriderRange.fromPrice.toFixed(2)}`}. {lowriderRange.wheels} wheels ·{" "}
        {lowriderRange.frames} frames.
      </p>
      <div className="mt-7 grid gap-6 md:grid-cols-2">
        {lowriders.map((model) => (
          <Link
            key={model.slug}
            to="/range/$size"
            params={{ size: model.slug }}
            className="group block border-b pb-5"
          >
            <img
              src={model.image}
              width={1122}
              height={1402}
              loading="lazy"
              alt={`${model.name} in black and white`}
              className="aspect-[4/5] w-full object-contain"
            />
            <h3 className="sport-heading mt-4 text-2xl group-hover:underline">{model.name} ↗</h3>
            <p className="mt-2 text-muted-foreground">{model.description}</p><ColourOptions frameOnly />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function LowriderDetail({ model }: { model: (typeof lowriders)[number] }) {
  return (
    <section className="site-container py-8 md:py-16">
      <Link to="/range" search={{ category: "lowriders" }} className="text-sm underline">
        ← Something Different
      </Link>
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
        <img
          src={model.image}
          alt={`${model.name} in black and white`}
          width={1122}
          height={1402}
          className="w-full"
        />
        <div>
          <p className="eyebrow">Terrier Cycles · Lowriders</p>
          <h1 className="sport-heading mt-3 text-4xl sm:text-5xl">{model.name}</h1>
          <p className="my-5 text-muted-foreground">{model.description}</p>
          <dl className="divide-y border-y">
            {[
              ["Wheel sizes", lowriderRange.wheels],
              ["Frame options", lowriderRange.frames],
              ["Colours", lowriderRange.colours],
            ].map(([key, value]) => (
              <div key={key} className="flex justify-between gap-3 py-2">
                <dt>{key}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <ColourOptions frameOnly />
          <p className="my-5 font-bold">
            Lowrider range from {`R${lowriderRange.fromPrice.toFixed(2)}`}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <WhatsAppButton message={lowriderMessage(model.name)}>
              Enquire about this model
            </WhatsAppButton>
            <ProductShare product={model} />
            <AskForFitButton sizeSlug={model.slug} label="Check the fit" />
          </div>
        </div>
      </div>
    </section>
  );
}
