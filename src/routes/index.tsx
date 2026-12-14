import { ColourOptions } from "@/components/site/ColourOptions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Factory, House, Truck } from "lucide-react";
import { formatRand, products } from "@/lib/catalogue";
import { images } from "@/lib/showroom-images";
import { pageHead } from "@/lib/seo";
import { DesignTeaser } from "@/components/site/DesignTeaser";

const rides = [
  { category: "kids", name: "Kids’ BMX", image: images.models["12"] },
  { category: "junior", name: "Junior & everyday MTB", image: images.models["20"] },
  { category: "performance", name: "Performance MTB", image: images.performance29 },
  { category: "lowriders", name: "Something Different", image: "/showroom/lowrider-stretch.webp" },
] as const;

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "Terrier Cycles | Built Different",
      "Explore South African Terrier bicycles, from first BMX rides and Lowrider cruisers to full-suspension competition mountain bikes.",
      images.performance29,
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="site-container race-stripe grid items-center gap-5 py-8 lg:grid-cols-[2fr_3fr] lg:gap-x-5 lg:py-14">
        <div>
          <p className="eyebrow border-l-4 border-lime-400 pl-3">29″ Competition series</p>
          <h1 className="sport-heading mt-4 text-[clamp(3.5rem,6.7vw,6.5rem)]">
            Built
            <br />
            Different.
          </h1>
        </div>
        <img
          src={images.performance29}
          alt="White and charcoal Terrier 29 full-suspension mountain bikes"
          width={1440}
          height={621}
          fetchPriority="high"
          className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1"
        />
        <div>
          <p className="max-w-md text-lg italic">
            South African full-suspension performance. Meet the lightweight Terrier 29.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              to="/range"
              className="inline-flex items-center gap-2 bg-lime-400 px-5 py-3 font-bold text-black"
            >
              Explore the range <ArrowRight size={17} />
            </Link>
            <Link to="/terrier-29" className="py-2 font-bold underline underline-offset-4">
              View 29″ Performance
            </Link>
          </div>
        </div>
      </section>
      <section className="site-container border-t py-8">
        <h2 className="sport-heading text-3xl">Choose your ride</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {rides.map((ride) => (
            <Link
              key={ride.category}
              to="/range"
              search={{ category: ride.category }}
              className="group flex flex-col justify-between border p-3"
            >
              <img
                src={ride.image}
                alt=""
                loading="lazy"
                className="aspect-[2/1] w-full object-contain"
              />
              <h3 className="mt-3 flex justify-between gap-1 text-sm font-bold sm:text-lg group-hover:underline">
                {ride.name}
                <span aria-hidden>↗</span>
              </h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="site-container border-t py-10 lg:py-14" aria-labelledby="factory-direct-heading">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow border-l-4 border-lime-400 pl-3">The TERRIER business model</p>
            <h2 id="factory-direct-heading" className="sport-heading mt-4 text-4xl">
              Direct from our factory. Straight to your door.
            </h2>
            <p className="mt-4 text-lg font-bold">Great bicycles. Fair prices. No unnecessary markups.</p>
            <p className="mt-3">
              Operating from our factory in Randburg, Johannesburg, we sell directly to our
              customers through our online showroom. We do not operate physical retail shops
              or showrooms, so we can pass the savings on to you.
            </p>
            <Link to="/range" className="mt-5 inline-flex min-h-11 items-center gap-2 bg-lime-400 px-5 py-3 font-bold text-black">
              Explore the TERRIER range <ArrowRight size={17} />
            </Link>
          </div>
          <div>
            <div className="grid grid-cols-3 items-center gap-2 border-y py-5 text-center">
              <div className="flex flex-col items-center gap-2">
                <Factory aria-hidden="true" size={30} />
                <span className="text-sm font-bold">Our factory</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Truck aria-hidden="true" size={30} />
                <span className="text-sm font-bold">Direct delivery</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <House aria-hidden="true" size={30} />
                <span className="text-sm font-bold">Your home</span>
              </div>
            </div>
            <dl className="mt-3 divide-y">
              <div className="py-3">
                <dt className="font-bold">No expensive retail showrooms</dt>
                <dd className="mt-1 text-sm">Lower operating overheads mean better prices for you.</dd>
              </div>
              <div className="py-3">
                <dt className="font-bold">No middlemen or additional retail markups</dt>
                <dd className="mt-1 text-sm">Buy directly from the manufacturer.</dd>
              </div>
              <div className="py-3">
                <dt className="font-bold">Nationwide delivery</dt>
                <dd className="mt-1 text-sm">From our factory to your doorstep, anywhere in South Africa.</dd>
              </div>
            </dl>
            <p className="sport-heading mt-5 border-l-4 border-lime-400 pl-3 text-2xl">
              We cut out the middlemen. Not the quality.
            </p>
          </div>
        </div>
      </section>
      <section className="site-container py-8">
        <div className="flex items-end justify-between gap-3">
          <h2 className="sport-heading text-3xl">Featured bikes</h2>
          <Link to="/range" className="text-sm underline">
            View all bikes
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products
            .filter((p) => ["12", "18", "26", "27-5"].includes(p.slug))
            .map((p) => (
              <Link
                key={p.slug}
                to="/range/$size"
                params={{ size: p.slug }}
                className="group border-b pb-4"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-contain"
                />
                <h3 className="sport-heading mt-3 text-xl group-hover:underline">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.stage}</p>
                <p className="mt-1 font-bold">{formatRand(p.basePrice)}</p><ColourOptions />
              </Link>
            ))}
        </div>
      </section>
      <section className="site-container py-8">
        <div className="fit-accent flex flex-wrap items-center justify-between gap-5 border-y py-7">
          <div>
            <h2 className="sport-heading text-3xl">Find your Terrier</h2>
            <p className="mt-2">Compare fit, riding style and budget with Terrier Assist.</p>
          </div>
          <Link to="/find-your-terrier" className="category-link">
            Find my size →
          </Link>
        </div>
      </section>
      <section className="site-container py-8">
        <DesignTeaser />
      </section>
      <section className="site-container grid items-center gap-7 py-12 md:grid-cols-2">
        <img src={images.workshop} loading="lazy" alt="The Randburg workshop" className="w-full" />
        <div>
          <p className="eyebrow">Terrier engineering</p>
          <h2 className="sport-heading mt-3 text-4xl">Built in Randburg.</h2>
          <p className="my-4">
            TERRIER takes its name and its compact, muscular lines from the founder’s two pitbulls.
            Meet the South African team behind the bikes.
          </p>
          <Link to="/about" className="font-bold underline underline-offset-4">
            Our story &amp; engineering →
          </Link>
        </div>
      </section>
    </>
  );
}
