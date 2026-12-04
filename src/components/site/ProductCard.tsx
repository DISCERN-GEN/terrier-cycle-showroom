import { ColourOptions } from "@/components/site/ColourOptions";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatRand, type Product } from "@/lib/catalogue";
import { ProductShare } from "./ProductShare";
import { StatusBadge } from "./StatusBadge";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/45">
      <Link
        to="/range/$size"
        params={{ size: p.slug }}
        className="relative block aspect-[4/5] overflow-hidden bg-arctic"
        aria-label={`View ${p.name} bicycle`}
      >
        <img
          src={p.image}
          alt={`${p.name} bicycle illustration`}
          loading="lazy"
          width={1122}
          height={1402}
          className="h-full w-full object-contain"
        />

      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">{p.stage}</p>
          <StatusBadge status={p.status} className="rounded-full" />
        </div>
        <h3 className="text-2xl font-extrabold">
          <Link to="/range/$size" params={{ size: p.slug }} className="hover:text-primary">
            {p.name}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <ColourOptions />
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Retail price</p>
            <p className="font-display text-2xl font-bold">{formatRand(p.basePrice)}</p>
          </div>
          <div className="flex items-center gap-2">
            <ProductShare product={p} />
            <Link
              to="/range/$size"
              params={{ size: p.slug }}
              className="grid size-11 place-items-center rounded-full border border-border text-foreground hover:border-primary hover:text-primary"
              aria-label={`View details for ${p.name}`}
            >
              <ArrowUpRight className="size-5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
