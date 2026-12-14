import { COMPANY, colourDescription, accentColours, performance29, formatRand, lowriders, lowriderRange, products, type Product } from "./catalogue";
import { images } from "./showroom-images";
import { socialImages } from "./social-images";

export const SITE_ORIGIN = "https://terrier-cycle-showroom.lovable.app";

export function siteUrl(path: string) {
  return new URL(path, SITE_ORIGIN).href;
}

export function productUrl(product: { slug: string }) {
  return siteUrl(`/range/${product.slug}`);
}

const publicPages = [
  ["/", "Home"],
  ["/terrier-29", "Terrier 29 Performance MTB"],
  ["/find-your-terrier", "Find your Terrier"],
  ["/range", "Terrier bicycle catalogue"],
  ["/about", "About and engineering"],
  ["/design-your-terrier", "Design Your Terrier"],
  ["/wholesale", "Wholesale and retail partners"],
  ["/become-an-agent", "Regional agent applications"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms of use"],
] as const;

export function sitemapXml() {
  const urls = [...publicPages.map(([path]) => siteUrl(path)), ...[...products, ...lowriders].map(productUrl)];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
}

export function crawlerSummary() {
  return [
    "# VaVa Voom Cycles",
    "",
    "> South African bicycle brand offering the Terrier range. Factory in Randburg and office in Willowmore, Eastern Cape. Retail prices are in South African rand. Contact the team via WhatsApp to enquire or confirm fit, availability and options.",
    "",
    colourDescription,
    "Accent examples: " + accentColours.map(c=>c.name).join(", "),
    "## Terrier bicycles",
    "",
    ...products.map(
      (p) =>
        `- [${p.name}, ${p.size}](${productUrl(p)}): ${formatRand(p.basePrice)} · ${p.status}. ${p.description} Image: ${siteUrl(p.image)}`,
    ),
    "",
    "## Something Different",
    ...lowriders.map((p) => `- [${p.name}](${productUrl(p)}): ${p.description} ${lowriderRange.wheels} wheels, ${lowriderRange.frames} frames. Lowrider range from ${formatRand(lowriderRange.fromPrice)}.`),
    "",
    "## Terrier 29 Performance MTB",
    "",
    `- [Terrier 29 Performance MTB](${siteUrl("/terrier-29")}): Full suspension, hydroformed aluminium, carbon-fibre rims and handlebar, electronic shifting and a complete weight of 11.6 kg. VaVa Voom Cycles reports that its first production-ready unit completed testing and quality control. 12-speed (1×12), from R3,890. Image: ${siteUrl(performance29.image)}. Enquire to confirm availability and ordering details.`,
    "",
    "## Site pages",
    "",
    ...publicPages.map(([path, name]) => `- [${name}](${siteUrl(path)})`),
    "",
  ].join("\n");
}

export function pageHead(path: string, title: string, description: string, image?: string) {
  const url = siteUrl(path);
  const shareImage = socialImages[path] ?? image;
  const imageUrl = shareImage && siteUrl(shareImage);
  const label = publicPages.find(([page]) => page === path)?.[1] ?? title.split(" | ")[0] ?? title;
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "VaVa Voom Cycles" },
      { property: "og:locale", content: "en_ZA" },
      { name: "twitter:card", content: imageUrl ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(imageUrl
        ? [
            { property: "og:image", content: imageUrl },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:type", content: "image/jpeg" },
            { property: "og:image:alt", content: title },
            { name: "twitter:image", content: imageUrl },
          ]
        : []),
    ],
    scripts: path === "/" ? [] : [jsonLd({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
        ...(path.startsWith("/range/") ? [{ "@type": "ListItem", position: 2, name: "Terrier bicycle catalogue", item: siteUrl("/range") }] : []),
        { "@type": "ListItem", position: path.startsWith("/range/") ? 3 : 2, name: label, item: url },
      ],
    })],
  };
}

function jsonLd(data: object) {
  return { type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export function businessScript() {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": siteUrl("/#business"),
    name: "VaVa Voom Cycles",
    url: siteUrl("/"),
    logo: siteUrl(images.logo),
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: { "@type": "PostalAddress", addressLocality: "Randburg", addressCountry: "ZA" },
    location: { "@type": "Place", name: "Willowmore office", address: { "@type": "PostalAddress", addressLocality: "Willowmore", addressRegion: "Eastern Cape", addressCountry: "ZA" } },
  });
}

export function lowriderHead(model: (typeof lowriders)[number]) {
  const path = `/range/${model.slug}`;
  const description = `${model.description} ${lowriderRange.wheels} wheels; ${lowriderRange.frames} frames. Colours: ${lowriderRange.colours}. Confirm model pricing and availability on WhatsApp.`;
  const head = pageHead(path, `${model.name} | VaVa Voom Cycles`, description, model.image);
  return {
    ...head,
    meta: head.meta.map((meta) => meta.property === "og:type" ? { ...meta, content: "product" } : meta),
    scripts: [...head.scripts, jsonLd({
      "@context": "https://schema.org", "@type": "Product", "@id": siteUrl(path + "#product"),
      name: model.name, description, image: siteUrl(model.image), url: siteUrl(path),
      brand: { "@type": "Brand", name: "Terrier" }, color: ["Charcoal Black", "Arctic White"],
      // The visible price is range-wide, not a confirmed price for this model.
    })],
  };
}

export function performanceHead() {
  const path = "/terrier-29";
  const description = "Discover the Terrier 29: hydroformed aluminium, carbon-fibre components, electronic shifting, full suspension and an 11.6 kg complete bicycle weight.";
  const head = pageHead(path, "Terrier 29 Performance MTB — VaVa Voom Cycles", description, images.performance29);
  return {
    ...head,
    meta: head.meta.map((meta) => meta.property === "og:type" ? { ...meta, content: "product" } : meta),
    scripts: [...head.scripts, jsonLd({
      "@context": "https://schema.org", "@type": "Product", "@id": siteUrl(path + "#product"),
      name: performance29.name, description, image: siteUrl(images.performance29), url: siteUrl(path),
      brand: { "@type": "Brand", name: "Terrier" },
      weight: { "@type": "QuantitativeValue", value: 11.6, unitCode: "KGM" },
      offers: { "@type": "AggregateOffer", lowPrice: performance29.basePrice, priceCurrency: "ZAR", url: siteUrl(path) },
    })],
  };
}

export function productHead(p: Product) {
  const path = `/range/${p.slug}`;
  const name = `Terrier ${p.size}`;
  const description = `${p.description} ${formatRand(p.basePrice)} · ${p.status}. ${colourDescription}`;
  const head = pageHead(path, `${name} Bicycle | VaVa Voom Cycles`, description, p.image);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": productUrl(p) + "#product",
    name,
    description: `${p.description} ${colourDescription}`,
    color: ["Charcoal Black", "Arctic White"],
    additionalProperty: [{ "@type": "PropertyValue", name: "Accent colour", value: "Any custom-mixed colour" }],
    image: siteUrl(p.image),
    url: productUrl(p),
    brand: { "@type": "Brand", name: "Terrier" },
    offers: {
      "@type": "Offer",
      url: productUrl(p),
      price: p.basePrice,
      priceCurrency: "ZAR",
      availability: `https://schema.org/${p.status === "Available" ? "InStock" : "OutOfStock"}`,
      seller: { "@type": "Organization", name: "VaVa Voom Cycles" },
    },
  };
  return {
    ...head,
    meta: [
      ...head.meta.map((meta) =>
        meta.property === "og:type" ? { ...meta, content: "product" } : meta,
      ),
      { property: "product:price:amount", content: String(p.basePrice) },
      { property: "product:price:currency", content: "ZAR" },
    ],
    scripts: [
      ...head.scripts,
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      },
    ],
  };
}
