import { describe, expect, it } from "vitest";
import { baseEquipment, getProduct, upgradesFor, waLink, MSG } from "@/lib/catalogue";

const price = (slug: string, name: string) => upgradesFor(getProduct(slug)!).find((u) => u.name === name)?.price;

describe("upgrade pricing", () => {
  it("halves upgrades on 12-16 inch", () => {
    expect(price("12", "Full package")).toBe(375);
    expect(price("16", "Disc brakes")).toBe(150);
    expect(price("14", "Advanced single-crown fork with shocks")).toBe(175);
  });
  it("full price from 18 inch", () => {
    expect(price("18", "Full package")).toBe(750);
    expect(price("24", "Tyre upgrade")).toBe(250);
  });
  it("28-speed only on 26 inch", () => {
    expect(price("26", "28-speed")).toBe(350);
    expect(price("24", "28-speed")).toBeUndefined();
  });
  it("hydraulic is price on request", () => {
    expect(price("20", "Hydraulic disc brakes")).toBeNull();
  });
  it("27.5 has no paid upgrades", () => {
    expect(upgradesFor(getProduct("27-5")!)).toEqual([]);
  });
  it("product WhatsApp message names the size", () => {
    expect(decodeURIComponent(waLink(MSG.product('26"')))).toContain('Terrier 26"');
    expect(waLink("x")).toMatch(/^https:\/\/wa\.me\/27722877798\?text=/);
  });
});


describe("revised 27.5 equipment", () => {
  it("uses the supplied hardtail frame while retaining included flagship upgrades", () => {
    const product = getProduct("27-5");
    if (!product) throw new Error("Missing 27.5 model");
    expect(baseEquipment(product)).toContain("29-inspired hardtail MTB frame with rigid rear triangle");
    expect(baseEquipment(product)).toContain("1x12 (12-speed) drivetrain");
    expect(product.basePrice).toBe(3250);
    expect(upgradesFor(product)).toEqual([]);
  });
});
