import { Link } from "@tanstack/react-router";
import { BrandLogo } from "./BrandLogo";
import { COMPANY, MSG, waLink } from "@/lib/catalogue";
import { NAV } from "./Header";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="site-container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] md:py-20">
        <div className="md:col-span-2 lg:col-span-1">
          <BrandLogo />
          <p className="mt-4 font-display text-2xl font-extrabold uppercase">Terrier — Never back down.</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">Engineered by South African engineers. Built for what's next.</p>
        </div>
        <div>
          <p className="eyebrow mb-3">Explore</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Partner with TERRIER</p>
          <ul className="mb-7 space-y-3 text-sm text-muted-foreground">
            <li><Link to="/wholesale" className="hover:text-primary">Wholesale quotations</Link></li>
            <li><Link to="/become-an-agent" className="hover:text-primary">Become an agent</Link></li>
          </ul>
          <p className="eyebrow mb-3">Contact</p>
          <ul className="space-y-3 text-sm text-muted-foreground [&_a]:break-words">
            <li>Factory: {COMPANY.factory}</li>
            <li>Office: {COMPANY.office}</li>
            <li><a href={`mailto:${COMPANY.email}`} className="hover:text-primary">{COMPANY.email}</a></li>
            <li><a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">Chat on WhatsApp · {COMPANY.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="site-container flex flex-wrap justify-between gap-x-6 gap-y-5 py-8 pb-32 text-xs leading-relaxed text-muted-foreground sm:pb-8">
          <p className="w-full max-w-4xl">Retail prices in ZAR, subject to change. Products marked Coming Soon, Coming Next or In Development are not for sale. Product images are for illustration.</p>
          <p>© {new Date().getFullYear()} VaVa Voom Cycles. Proudly South African.</p>
          <p className="flex gap-4"><Link to="/privacy" className="hover:text-foreground">Privacy</Link><Link to="/terms" className="hover:text-foreground">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
