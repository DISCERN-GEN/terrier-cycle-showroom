import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

export function WhatsAppButton({ message, children, variant = "primary", className }: { message: string; children: ReactNode; variant?: "primary" | "outline"; className?: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/85" : "border border-foreground/40 text-foreground hover:border-primary hover:text-primary",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden />
      {children}
    </a>
  );
}
