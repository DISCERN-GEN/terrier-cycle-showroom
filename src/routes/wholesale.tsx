import { createFileRoute } from "@tanstack/react-router";
import { MSG } from "@/lib/catalogue";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { HandoffForm, PROVINCES } from "@/components/site/HandoffForm";

export const Route = createFileRoute("/wholesale")({
  head: () => pageHead("/wholesale", "Wholesale & Retail Partners — VaVa Voom Cycles", "Stock the Terrier range. Bicycle shops, resellers and retail partners: contact us for a quotation."),
  component: Wholesale,
});

function Wholesale() {
  return (
    <>
      <PageHero eyebrow="Wholesale & retail partners" title="Contact us for a quotation.">We work with bicycle shops, resellers and retail partners. Wholesale pricing is quoted individually — the retail prices on this site are not wholesale prices.</PageHero>
      <section className="site-container py-16 md:py-24"><div className="max-w-3xl">
        <WhatsAppButton message={MSG.wholesale}>Request a wholesale quotation</WhatsAppButton>
        <h2 className="mt-16 border-t border-border pt-10 text-2xl font-extrabold uppercase">Or send your business details</h2>
        <div className="mt-10">
          <HandoffForm
            intro="Hello VaVa Voom Cycles, I am interested in becoming a wholesale customer or retail partner. Please contact me with a quotation."
            submitLabel="Send wholesale enquiry on WhatsApp"
            fields={[
              { name: "business", label: "Business name", required: true },
              { name: "contact", label: "Contact name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true },
              { name: "town", label: "Town", required: true },
              { name: "province", label: "Province", type: "select", options: PROVINCES, required: true },
              { name: "current", label: "Current business", required: true },
              { name: "models", label: "Interested models / categories" },
              { name: "volume", label: "Estimated order volume" },
              { name: "comments", label: "Comments", type: "textarea" },
            ]}
          />
        </div>
      </div></section>
    </>
  );
}
