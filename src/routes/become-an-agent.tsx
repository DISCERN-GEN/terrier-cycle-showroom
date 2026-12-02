import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { HandoffForm, PROVINCES } from "@/components/site/HandoffForm";

export const Route = createFileRoute("/become-an-agent")({
  head: () => pageHead("/become-an-agent", "Become a Regional Agent — VaVa Voom Cycles", "Apply to represent VaVa Voom Cycles and the Terrier range in your area."),
  component: Agent,
});

function Agent() {
  return (
    <>
      <PageHero eyebrow="Regional agents" title="Represent VaVa Voom in your area.">We're looking for people who want to grow the Terrier brand in their region. Applying starts a conversation — it doesn't guarantee an agency agreement, exclusivity, commission or territory.</PageHero>
      <section className="site-container py-16 md:py-24"><div className="max-w-3xl">
        <HandoffForm
          intro="Hello VaVa Voom Cycles, I would like to apply to become a regional agent."
          submitLabel="Send application on WhatsApp"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "business", label: "Business name" },
            { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "province", label: "Province", type: "select", options: PROVINCES, required: true },
            { name: "town", label: "Town / area", required: true },
            { name: "experience", label: "Experience", type: "textarea", required: true },
            { name: "current", label: "Current business", type: "textarea" },
            { name: "opportunity", label: "Proposed opportunity", type: "textarea", required: true },
          ]}
        />
      </div></section>
    </>
  );
}
