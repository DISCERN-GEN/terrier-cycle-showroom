# Terrier Cycle Showroom

Build the official brand website for VaVa Voom Cycles and the Terrier bicycle range ('NEVER BACK DOWN') according to the master build specification in the attached PDF (VaVa_Voom_Terrier_Lovable_Master_Prompt_v2.pdf) and the attached brand assets (Pitbull Logo, Bulldog Emblem, Showroom Display hero, Randburg workshop photo, Design Studio teaser, Terrier 29 and Auto-Shift blueprints, and 26\" and 27.5\" bike models; additional bike sizes 12\" through 24\" are being supplied immediately).

Key requirements:
1. Brand & Design:
   - Charcoal black and Arctic white aesthetic, engineering-led, modern South African bicycle brand.
   - Use the attached Pitbull Logo (header/footer) and Bulldog Emblem (badges/specs).
   - Factory in Randburg, office in Willowmore, Eastern Cape.
   - WhatsApp Business: +27 72 287 7798 (canonical link: https://wa.me/27722877798).

2. Catalogue Range (all 9 confirmed sizes):
   - 12\": R380 (Available)
   - 14\": R520 (Available)
   - 16\": R720 (Available)
   - 18\": R920 (Available)
   - 20\": R1,290 (Available)
   - 22\": R1,490 (Available)
   - 24\": R1,690 (Available)
   - 26\": R1,890 (Available)
   - 27.5\" (flagship): R3,250 (Available, includes double-crown fork, disc brakes, tyre upgrade, and 1x12 drivetrain standard).

3. Pricing & Upgrade Rules:
   - Base model equipment: 12–16 inch kids’ BMX bikes have training wheels. The 18–26 inch hardtails have front suspension, medium-fat tyres, a sloping top tube, a thicker down tube and 21-speed (3×7) gearing. The 27.5-inch flagship is a full-suspension competition MTB.
   - Free personalisation (R0): customer name decals, Charcoal Black or Arctic White base colour, custom accent colour, arranged via WhatsApp design catalogue.
   - Display-only paid upgrades price list: single-crown fork (R350 / R175 for 12\"-16\"), double-crown fork (R450 / R225 for 12\"-16\"), disc brakes (R300 / R150 for 12\"-16\"), hydraulic disc brakes ('Price on request'), tyre upgrade (R250 / R125 for 12\"-16\"), 28-speed for 26\" only (R350), full package (R750 / R375 for 12\"-16\").
   - Upgrades are strictly display-only informational price lists (no shopping cart, configurator controls, or running totals).

4. Pages & Routing:
   - Homepage (/) led by the Terrier 29 performance MTB, with a horizontal carousel for the nine established youth-range models, studio teaser, Randburg workshop story, engineering philosophy, and innovation roadmap.
   - Catalogue page (/range) with wheel-size filtering and status badges.
   - Dedicated Product Detail Pages (/range/:size) with full specs, separated base model vs optional upgrades, and pre-filled WhatsApp enquiry CTA.
   - Dedicated Terrier 29 performance page (/terrier-29) documenting confirmed specifications, the reported testing milestone and engineering development approach. It is a separate performance category, not a tenth youth-range size.
   - Design Your Terrier Teaser (/design-your-terrier): Coming Soon teaser only (no interactive configurator or mockups), featuring the studio teaser graphic and WhatsApp design catalogue request.
   - Wholesale & Retail Partners (/wholesale): No prices published, 'Contact us for a quotation', WhatsApp quotation button.
   - Regional Agent Application (/become-an-agent): Honest application form with WhatsApp handoff.
   - About & Engineering (/about): Factory background, engineering discipline, completed Terrier 29 production milestone, and mechanical automatic gear-change development.
   - Contact (/contact) and Legal (/privacy, /terms).

5. Lead-Capture AI Chat Assistant:
   - Embed an in-app AI chat widget styled with VaVa Voom branding.
   - Answers basic questions about the Terrier range, wheel sizes, base equipment, free personalisation, and confirmed pricing.
   - Naturally collects the visitor's contact details (name, email/phone) and reason for visiting (sizing recommendation, custom build, wholesale, or agent inquiry).
   - Provides a direct 'Continue on WhatsApp' handoff pre-filled with the captured details and enquiry context.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://terrier-cycle-showroom.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/618bf7b9-d82c-481f-8142-dc75cd53b602).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Performance MTB milestone

The first production-ready Terrier 29 has completed its reported testing and quality-control milestone. Confirmed details include hydroformed aluminium frame and chassis, carbon-fibre rims and handlebar, electronic shifting, full suspension, a compact lithium battery pack, dedicated charge port, and an 11.6 kg complete bicycle weight. The first unit completed two 500 km return-trip cycles. No retail price, stock quantity, delivery time or independent certification is published; customers enquire directly.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Replacing showroom images in Lovable

Upload the image in Lovable and name the slot in your request, for example “Use this upload for lowriderStretch” or “Replace models.27-5 with this full-suspension bike”. The slot map is in `src/lib/showroom-images.ts`. Point the named slot to the new upload’s asset URL and retain the old pointer. Catalogue cards, detail pages and social previews use the same model image. The logo slot is the header/footer wordmark and mark is the browser icon. The empty brandStory and engineeringDetail slots are ready for the founder’s dogs and a suspension close-up. Those images appear automatically when their slots have a URL. Use uncropped bicycle images with both wheels visible.
