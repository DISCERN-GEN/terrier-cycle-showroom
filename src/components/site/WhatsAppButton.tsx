import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function WhatsAppButton({ message, children, variant = "primary", className }: { message: string; children: ReactNode; variant?: "primary" | "outline"; className?: string }) {
  return (
    <Button asChild variant={variant === "primary" ? "default" : "outline"}
      className={cn("h-auto min-h-12 max-w-full whitespace-normal rounded-sm px-5 py-3 text-sm font-semibold leading-relaxed", className)}
    ><a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden />
      {children}
    </a></Button>
  );
}
