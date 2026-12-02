import { createFileRoute } from "@tanstack/react-router";
import { COMPANY } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("/privacy", "Privacy Policy — VaVa Voom Cycles", "How VaVa Voom Cycles handles the information you share with us."),
  component: () => (
    <>
      <PageHero eyebrow="Legal · draft to be reviewed" title="Privacy policy" />
      <section className="site-container py-16 text-muted-foreground md:py-24"><div className="max-w-3xl space-y-7 leading-relaxed">
        <p>This is a placeholder policy and will be updated by VaVa Voom Cycles.</p>
        <p><strong className="text-foreground">Forms.</strong> Our wholesale and agent forms don't store your details on this website. They open WhatsApp with your details filled in, and you choose whether to send them.</p>
        <p><strong className="text-foreground">Chat assistant.</strong> Messages you type into Terrier Assist are sent to an AI service to generate replies. Conversations aren't saved on this site and reset when you reload the page.</p>
        <p><strong className="text-foreground">WhatsApp.</strong> Messages you send us on WhatsApp are handled under WhatsApp's own terms and privacy policy.</p>
        <p><strong className="text-foreground">Hosting.</strong> Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
        <p>Questions: <a href={`mailto:${COMPANY.email}`} className="underline">{COMPANY.email}</a>.</p>
      </div></section>
    </>
  ),
});
