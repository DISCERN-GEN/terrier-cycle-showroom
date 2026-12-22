import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

import { COMPANY, waLink } from "@/lib/catalogue";

const sections = [
  [
    "orders",
    "Buying from TERRIER",
    "VaVa Voom Cycles sells TERRIER bicycles factory-direct in South Africa. Our Randburg factory is closed to walk-ins. Email us at voomcycles@gmail.com for orders, complaints and legal notices. Contact us before sending a bicycle back.",
    "Our website is a catalogue at terrier-cycle-showroom.lovable.app. You can enquire through WhatsApp or email. The automated assistant gives guidance only. A member of our team confirms stock, fit, price and delivery with you. Never send the assistant payment details, identity documents or a child’s identifying information.",
    "Products marked Coming Soon, Coming Next or In Development are unavailable for purchase. Images illustrate the range. We will confirm the actual model, colour, components and any final assembly required before you order. We need your agreement for substitutions."
  ],
  [
    "quote",
    "Your quote and payment",
    "Before you commit, we will send a written quote you can save. It sets out the specification, availability, deposit, balance, payment method, timing and total in South African rand, including upgrades, delivery, applicable taxes and other charges. Check it, ask us to correct mistakes or withdraw before placing your order.",
    "Our standard process is for you to accept the quote in writing and for our team to confirm the order in writing. We credit your deposit towards the price.",
    `You can also pay via WhatsApp Payments through our official WhatsApp number (${COMPANY.phone}). Check the recipient and amount against your written quote before paying. If anything differs or the banking details change, call us on that number first. Never send your PIN, one-time password or full card details in a chat.`,
    "Public social posts invite you to contact us. We use your order details to fulfil the order, arrange delivery with our courier and handle support. An enquiry does not sign you up for marketing. Later catalogue or website changes do not change your agreement. Save the quote, confirmation and these terms for your records."
  ],
  [
    "custom",
    "Standard and custom orders",
    "Choosing a stocked size or standard colour does not by itself make a bicycle bespoke, even if we assemble it after you order. Special orders can involve sourcing, making or altering goods specifically for you, such as a unique frame, commissioned component or personalised paintwork.",
    "Before irreversible work or special procurement, we will ask you to approve the specifications, price, timing and cancellation implications separately in writing. Contact us promptly to request changes. We will agree any extra cost or time with you before proceeding."
  ],
  [
    "cancel",
    "Cancelling before delivery",
    "Email or WhatsApp us with enough information to identify your order. Where section 17 of the Consumer Protection Act (CPA) applies, you can cancel an advance order. Any lawful cancellation charge must be reasonable, considering the goods, notice given, our reasonable opportunity to resell and normal industry practice. We will explain any deduction and refund the balance.",
    "No section 17 charge applies if the intended beneficiary’s death or hospitalisation prevents the order from being honoured. Section 17 excludes special-order goods. For those orders we will review the agreed terms, work completed and costs we can recover. Deposits are never automatically forfeited. These rules do not restrict separate rights concerning late delivery, defects or cooling-off."
  ],
  [
    "delivery",
    "Delivery dates and delays on our side",
    "Factory completion, dispatch to a courier and delivery to you are separate events. Tell us before ordering if a birthday, holiday or other deadline matters. We will distinguish estimates from agreed deadlines. An agreed date remains binding even if a later update gives a different estimate.",
    "If we expect a delay due to production backlogs, parts shortages, paint curing, safety checks, our own errors, courier problems or events beyond our control, we will contact you promptly. We will explain the cause, give a revised estimate, discuss alternatives and explain cancellation options. Silence does not mean you accept a new deadline.",
    "We will follow up with our courier and cover additional delivery or storage costs caused by us or our appointed courier. If we fail to provide a separately paid, guaranteed priority service through our fault, we will refund that priority fee. Your other remedies remain available."
  ],
  [
    "late",
    "If we miss the agreed period",
    "For electronic consumer orders covered by section 46 of the Electronic Communications and Transactions Act (ECTA), we must fulfil the order within 30 days after the day we receive it, unless we agree a different period with you. If we miss the applicable period, you can cancel on seven days’ written notice by email or WhatsApp. We will refund payments for the cancelled order without a cancellation penalty.",
    "If we cannot fulfil such an order because the goods are unavailable, we will notify you immediately and refund all payments within 30 days of that notice. These delivery protections also apply to qualifying personalised orders.",
    "Where CPA section 19 applies instead, we will deliver as agreed or within a reasonable time if no date is agreed. If we offer delivery at a different place, date or time, you may accept it, insist on the original arrangement if the time has not passed, or cancel without penalty for a full refund."
  ],
  [
    "missed",
    "Missed, lost or damaged deliveries",
    "Check your delivery address, phone number and access arrangements. Please arrange for someone authorised to receive the bicycle at the agreed time. If the address you supplied is incorrect or nobody is available at an agreed delivery attempt, we will contact you to arrange another attempt. We will explain any reasonable, actual additional courier cost and seek your agreement before charging it, only where lawful.",
    "Handing your parcel to our courier does not complete delivery to you. Tell us promptly if it goes missing, arrives damaged or differs from the order. Photos and packaging help us investigate, but missing them does not cancel your statutory rights. We will handle the courier claim and arrange the appropriate remedy with you."
  ],
  [
    "returns",
    "Cooling-off and returns",
    "For qualifying electronic purchases under ECTA section 44, you may cancel without giving a reason or paying a penalty within seven calendar days after receiving the goods. Tell us and we will provide return instructions. You pay only the direct return cost. We refund all payments within 30 days of cancellation, without a handling or restocking fee.",
    "This cooling-off right excludes goods made to your specifications or clearly personalised. A sourcing request alone does not necessarily meet that test. If required electronic disclosures or the opportunity to review, correct or withdraw are missing, ECTA section 43 allows cancellation within 14 days of receipt. Return the goods for a refund less only the direct return cost allowed by that section.",
    "If you explained a particular purpose and reasonably relied on our expertise, you may have a CPA section 20 return right if the bicycle proves unsuitable within ten business days after delivery. Contact us immediately. Statutory conditions apply. For a qualifying return on this ground we arrange return at our risk and expense, subject to lawful deductions for use or restoration. Defects follow the separate process below."
  ],
  [
    "warranty",
    "Defects, repairs and warranty",
    "If goods fail the CPA quality standards within six months of delivery, you may return them at our risk and expense, without penalty. You choose repair, replacement or a refund of the price paid. Contact us directly with proof of purchase and a description of the problem. We will arrange a reasonable assessment and handle your claim even if another manufacturer made the part.",
    "If a repair under CPA section 56 fails to resolve the problem or another failure, defect or unsafe feature appears within three months of repair, we must replace the goods or refund you. New or reconditioned parts installed during repair or maintenance and the labour to install them carry a three-month warranty from installation under CPA section 57, subject to its conditions. Longer applicable warranties remain in force.",
    "Normal wear and damage caused by crashes, misuse, poor maintenance, incorrect assembly or alterations are generally outside defect cover. For example, ordinary brake pad wear differs from premature failure caused by a defect. A modification does not automatically void an unrelated claim. Nothing limits your rights concerning unsafe products, inadequate instructions or defective workmanship."
  ],
  [
    "safety",
    "Before the first ride",
    "Do not ride a damaged, incomplete or unsafe bicycle. Follow the supplied instructions and model-specific torque settings. Check wheel retention, steering, brakes, pedals, saddle, tyres and frame before riding. If unsure, have a competent bicycle mechanic finish assembly and check the bicycle first. Stop riding if a fault develops and contact us.",
    "An adult should check a child’s fit, brake reach and setup and supervise use. Follow the model’s intended use and load limits. Do not assume a prototype or electric conversion is approved for public roads."
  ],
  [
    "complaints",
    "Complaints and disputes",
    "Send us your order reference or other proof of purchase, a short account of what happened and the outcome you want. We will investigate and reply in writing. If unresolved, you can approach the relevant ombud, regulator or court where permitted.",
    "South African law applies. No term excludes mandatory consumer rights or liability that the law does not allow us to exclude. Wholesale, dealer and agency arrangements require separate written agreements. Updated terms apply to future orders only."
  ]
] as const;

export const Route = createFileRoute("/terms")({
  head: () => pageHead("/terms", "Terms of use and sale — TERRIER Cycles", "Ordering, custom builds, delivery delays, returns, repairs and consumer rights at VaVa Voom Cycles."),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero eyebrow="TERRIER Cycles · South Africa" title="Terms of use and sale">
        Retail orders with VaVa Voom Cycles · Updated 23 December 2026
      </PageHero>
      <div className="site-container py-12 md:py-20">
        <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border pb-6 print:hidden">
          <a className="underline underline-offset-4" href={waLink("Hello TERRIER, I need help with an order.")}>WhatsApp {COMPANY.phone}</a>
          <a className="break-all underline underline-offset-4" href={"mailto:" + COMPANY.email}>{COMPANY.email}</a>
          <button type="button" className="font-semibold underline underline-offset-4" onClick={() => window.print()}>Print or save as PDF</button>
        </div>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] print:block">
          <nav aria-label="Terms sections" className="space-y-3 text-sm print:hidden">
            {sections.map(([id, title], i) => (
              <a key={id} href={"#" + id} className="block hover:underline">{i + 1}. {title}</a>
            ))}
          </nav>
          <article className="max-w-3xl space-y-10 leading-relaxed">
            <aside className="border-l-4 border-primary pl-5">
              <strong>Before you pay</strong>
              <p>Check the delivery deadline and any custom work in your quote. Personalised goods may be excluded from change-of-mind returns. Check the assembly requirements before riding.</p>
            </aside>
            {sections.map(([id, title, ...paragraphs], i) => (
              <section key={id} id={id} className="scroll-mt-32 space-y-4 border-t border-border pt-6">
                <h2 className="font-display text-2xl font-bold">{i + 1}. {title}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <div className="space-y-3 border-t border-border pt-6">
              <h2 className="font-display text-2xl font-bold">Get help</h2>
              <p>Email legal notices to <a className="break-all underline" href={"mailto:" + COMPANY.email}>{COMPANY.email}</a>. For order support, use <a className="underline" href={waLink("Hello TERRIER, I need help with an order.")}>WhatsApp {COMPANY.phone}</a>.</p>
              <a className="block underline" href="https://www.cgso.org.za/">Consumer Goods and Services Ombud</a>
              <a className="block underline" href="https://thencc.org.za/complaints/">National Consumer Commission</a>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
