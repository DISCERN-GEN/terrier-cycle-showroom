import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/vavavoom-pitbull-logo.png.asset.json";
import { MSG, waLink } from "@/lib/catalogue";
import { Button } from "@/components/ui/button";

export const NAV = [
  { to: "/terrier-29", label: "Terrier 29 Performance" },
  { to: "/range", label: "Terrier Range" },
  { to: "/design-your-terrier", label: "Design (Soon)" },
  { to: "/about", label: "Engineering & About" },
  { to: "/wholesale", label: "Wholesale" },
  { to: "/become-an-agent", label: "Become an Agent" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="site-container flex h-16 items-center justify-between gap-3 md:h-20">
        <Link to="/" className="shrink-0" aria-label="VaVa Voom Cycles home">
          <img
            src={logo.url}
            alt="VaVa Voom Cycles"
            width={130}
            height={50}
            className="h-10 w-auto md:h-12"
          />
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
              activeProps={{ className: "bg-primary/10 text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden h-11 rounded-full px-4 text-xs font-bold sm:inline-flex"
          >
            <a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 rounded-full border xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border xl:hidden"
          aria-label="Mobile"
        >
          <ul className="site-container flex flex-col gap-1 py-5">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3 text-base font-semibold"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Button asChild className="mt-4 h-12 w-full font-bold uppercase">
                <a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
