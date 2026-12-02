import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatRand, type Product } from "@/lib/catalogue";
import { ProductShare } from "./ProductShare";
import { StatusBadge } from "./StatusBadge";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/45">
      <Link
        to="/range/$size"
        params={{ size: p.slug }}
        className="relative block aspect-[3/2] overflow-hidden bg-arctic"
        aria-label={`View ${p.name} bicycle`}
      >
        <img
          src={p.image}
          alt={`${p.name} bicycle illustration`}
          loading="lazy"
          width={600}
          height={400}
          className="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3.5 py-1 font-display text-base font-black text-primary-foreground">
          {p.size}
        </span>
        {p.flagship && (
          <span className="absolute bottom-3 left-3 rounded-full bg-background px-3 py-1 text-xs font-bold text-foreground">
            Flagship
          </span>
        )}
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
              className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground hover:bg-primary/85"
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
