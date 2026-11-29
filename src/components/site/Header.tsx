import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/vavavoom-pitbull-logo.png.asset.json";
import { MSG, waLink } from "@/lib/catalogue";

export const NAV = [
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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link to="/" className="shrink-0" aria-label="VaVa Voom Cycles home">
          <img src={logo.url} alt="VaVa Voom Cycles" width={130} height={50} className="h-11 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-sm font-medium !text-primary" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer" className="hidden bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/85 sm:inline-block">Chat on WhatsApp</a>
          <button type="button" className="p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-4 py-4 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} onClick={() => setOpen(false)} className="block py-2 text-lg font-semibold">{n.label}</Link></li>
            ))}
            <li><a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer" className="mt-2 block bg-primary px-4 py-3 text-center font-bold uppercase text-primary-foreground">Chat on WhatsApp</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
