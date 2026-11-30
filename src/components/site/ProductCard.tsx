import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { formatRand, type Product } from "@/lib/catalogue";
import { StatusBadge } from "./StatusBadge";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link to="/range/$size" params={{ size: p.slug }} className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-ring">
      <div className="relative aspect-[3/2] overflow-hidden bg-arctic">
        <img src={p.image} alt={`Terrier ${p.size} bicycle`} loading="lazy" width={600} height={400} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
        {p.flagship && <span className="absolute left-3 top-3 bg-primary px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-primary-foreground">Flagship</span>}
        <div className="absolute bottom-3 right-3"><StatusBadge status={p.status} /></div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <div className="min-w-0">
            <p className="eyebrow">{p.size} wheel · {p.stage}</p>
            <h3 className="mt-2 text-2xl font-extrabold">{p.name}</h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{p.description}</p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-5">
          <div>
            <p className="eyebrow">{p.flagship ? "All upgrades included" : "Base model"}</p>
            <p className="font-display text-2xl font-bold">{formatRand(p.basePrice)}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary">View <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
        </div>
      </div>
    </Link>
  );
}
