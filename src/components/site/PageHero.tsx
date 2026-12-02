import type { ReactNode } from "react";
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="showroom-surface border-b">
      <div className="site-container py-12 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase tracking-tight md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {children && (
          <div className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
