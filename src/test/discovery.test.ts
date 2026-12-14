import { describe, expect, it } from "vitest";
import { baseEquipment, lowriders, products } from "@/lib/catalogue";
import { crawlerSummary, lowriderHead, performanceHead, productHead, productUrl, sitemapXml } from "@/lib/seo";

describe("product discovery", () => {
  it.each(products)("publishes one URL for $name across discovery and sharing", (product) => {
    const url = productUrl(product);
    const head = productHead(product);
    expect(head.links).toContainEqual({ rel: "canonical", href: url });
    expect(head.meta).toContainEqual({ property: "og:url", content: url });
    const script = head.scripts.find((script) => JSON.parse(script.children)["@type"] === "Product")!;
    expect(script.type).toBe("application/ld+json");
    expect(JSON.parse(script.children)).toMatchObject({
      "@type": "Product",
      url,
      image: expect.stringMatching(/^https:\/\//),
      offers: { url, price: product.basePrice, priceCurrency: "ZAR" },
    });
    expect(sitemapXml()).toContain(`<loc>${url}</loc>`);
    expect(crawlerSummary()).toContain(`(${url})`);
  });

  it("publishes the Terrier 29 performance page without a catalogue offer", () => {
    const url = "https://terrier-cycle-showroom.lovable.app/terrier-29";
    expect(sitemapXml().split(`<loc>${url}</loc>`)).toHaveLength(2);
    expect(crawlerSummary()).toContain(`[Terrier 29 Performance MTB](${url})`);
    expect(products.some((product) => product.wheel === 29)).toBe(false);
  });

  it("publishes base equipment for the correct wheel-size group", () => {
    for (const product of products) {
      const equipment = baseEquipment(product);
      if (product.wheel <= 16) {
        expect(equipment).toContain("Training wheels");
        expect(equipment).not.toContain("Basic front shock fork");
      } else if (product.flagship) {
        expect(equipment).toContain("Full-suspension competition MTB frame");
        expect(equipment).toContain("1x12 (12-speed) drivetrain");
      } else {
        expect(equipment).toContain("3×7 (21-speed) drivetrain");
        expect(equipment).not.toContain("Training wheels");
      }
    }
  });
});

describe("Lowrider discovery", () => {
  it.each(lowriders)("does not present a range-wide starting price as an exact $name offer", (model) => {
    const product = lowriderHead(model).scripts.map((script) => JSON.parse(script.children)).find((data) => data["@type"] === "Product");
    expect(product).toBeDefined();
    expect(product.url).toBe(productUrl(model));
    expect(product).not.toHaveProperty("offers");
    expect(product.color).toEqual(["Charcoal Black", "Arctic White"]);
  });

  it("represents the 29-inch starting price as a minimum, not a fixed offer", () => {
    const product = performanceHead().scripts.map((script) => JSON.parse(script.children)).find((data) => data["@type"] === "Product");
    expect(product.offers).toMatchObject({ "@type": "AggregateOffer", lowPrice: 3890, priceCurrency: "ZAR" });
    expect(product.offers).not.toHaveProperty("price");
    expect(product.offers).not.toHaveProperty("availability");
  });

  it("keeps both model links distinct from the junior 20-inch bike", () => {
    const sitemap = sitemapXml();
    const summary = crawlerSummary();
    for (const slug of ["lowrider-upright", "lowrider-stretch", "20"]) {
      expect(sitemap).toContain(`/range/${slug}</loc>`);
      expect(summary).toContain(`/range/${slug})`);
    }
    expect(summary).toContain("Lowrider range from R720");
  });
});
