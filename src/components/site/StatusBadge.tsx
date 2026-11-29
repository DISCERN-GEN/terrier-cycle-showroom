import type { ProductStatus } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: ProductStatus | "Coming Next"; className?: string }) {
  const live = status === "Available";
  return (
    <span className={cn("inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-widest", live ? "border-primary text-primary" : "border-foreground/40 text-foreground/80", className)}>
      <span className={cn("size-1.5 rounded-full", live ? "bg-primary" : "bg-foreground/60")} aria-hidden />
      {status}
    </span>
  );
}
