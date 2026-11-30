import type { ReactNode } from "react";
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-border bg-card/40">
      <div className="site-container py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold uppercase md:text-5xl lg:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{children}</div>}
      </div>
    </section>
  );
}
