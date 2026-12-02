import t12 from "@/assets/terrier-12.png.asset.json";
import t14 from "@/assets/terrier-14.png.asset.json";
import t16 from "@/assets/terrier-16.png.asset.json";
import t18 from "@/assets/terrier-18.png.asset.json";
import t20 from "@/assets/terrier-20.png.asset.json";
import t22 from "@/assets/terrier-22.webp.asset.json";
import t24 from "@/assets/terrier-24.webp.asset.json";
import t26 from "@/assets/terrier-26.webp.asset.json";
import t275 from "@/assets/terrier-27-5.webp.asset.json";

export type ProductStatus = "Available" | "Coming Soon" | "In Development" | "Not Currently Listed";

export interface Product {
  slug: string;
  size: string;
  wheel: number;
  name: string;
  status: ProductStatus;
  basePrice: number;
  image: string;
  flagship: boolean;
  stage: string;
  description: string;
}

const BASE_EQUIPMENT = [
  "Standard frame and handlebars",
  "Basic front shock fork",
  "Standard medium-fat tyres",
  "No disc brakes",
];
const FLAGSHIP_EQUIPMENT = [
  "Standard frame and handlebars",
  "Advanced double-crown fork with shocks",
  "Disc brakes",
  "Tyre upgrade",
  "1x12 (12-speed) drivetrain",
];

export const products: Product[] = [
  { slug: "12", size: '12"', wheel: 12, name: "Terrier 12", status: "Available", basePrice: 380, image: t12.url, flagship: false, stage: "First bike", description: "The first-bicycle stage. Approachable and confidence-building, made for early balance and coordination." },
  { slug: "14", size: '14"', wheel: 14, name: "Terrier 14", status: "Available", basePrice: 520, image: t14.url, flagship: false, stage: "Developing confidence", description: "A progression for young riders who are developing confidence and independence on two wheels." },
  { slug: "16", size: '16"', wheel: 16, name: "Terrier 16", status: "Available", basePrice: 720, image: t16.url, flagship: false, stage: "Growing independence", description: "For growing independence: more riding, more exploring, and doing it with confidence." },
  { slug: "18", size: '18"', wheel: 18, name: "Terrier 18", status: "Available", basePrice: 920, image: t18.url, flagship: false, stage: "Growing riders", description: "The step between the 16-inch and 20-inch, for riders who are growing into a bigger bike." },
  { slug: "20", size: '20"', wheel: 20, name: "Terrier 20", status: "Available", basePrice: 1290, image: t20.url, flagship: false, stage: "Bigger riding", description: "Opens up bigger riding opportunities while riders keep developing their control." },
  { slug: "22", size: '22"', wheel: 22, name: "Terrier 22", status: "Available", basePrice: 1490, image: t22.url, flagship: false, stage: "Stepping up", description: "A step up in size and capability on the way toward the larger Terrier platforms." },
  { slug: "24", size: '24"', wheel: 24, name: "Terrier 24", status: "Available", basePrice: 1690, image: t24.url, flagship: false, stage: "Progressing riders", description: "A larger platform for progressing riders who are ready for more bike." },
  { slug: "26", size: '26"', wheel: 26, name: "Terrier 26", status: "Available", basePrice: 1890, image: t26.url, flagship: false, stage: "Larger platform", description: "The transition to a larger bicycle platform, and the only Terrier offered with the optional 28-speed." },
  { slug: "27-5", size: '27.5"', wheel: 27.5, name: "Terrier 27.5", status: "Available", basePrice: 3250, image: t275.url, flagship: true, stage: "Flagship MTB", description: "The flagship of the established youth range, written for MTB enthusiasts. Every upgrade comes standard, with a 1x12 (12-speed) drivetrain." },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function baseEquipment(p: Product): string[] {
  return p.flagship ? FLAGSHIP_EQUIPMENT : BASE_EQUIPMENT;
}

export interface UpgradeLine {
  name: string;
  price: number | null;
  note?: string;
}

const UPGRADES: { name: string; price: number | null; note?: string; only26?: boolean }[] = [
  { name: "Advanced single-crown fork with shocks", price: 350, note: "Alternative to the basic fork" },
  { name: "Advanced double-crown fork with shocks", price: 450, note: "Alternative to the basic fork" },
  { name: "Disc brakes", price: 300 },
  { name: "Hydraulic disc brakes", price: null, note: "Alternative to disc brakes" },
  { name: "Tyre upgrade", price: 250 },
  { name: "28-speed", price: 350, only26: true },
  { name: "Full package", price: 750, note: "Double-crown fork, disc brakes and tyre upgrade. Excludes the 28-speed." },
];

/** Display-only price list. Empty for the flagship (everything included). */
export function upgradesFor(p: Product): UpgradeLine[] {
  if (p.flagship) return [];
  const half = p.wheel <= 16;
  return UPGRADES.filter((u) => !u.only26 || p.wheel === 26).map((u) => {
    const line: UpgradeLine = { name: u.name, price: u.price === null ? null : half ? u.price / 2 : u.price };
    if (u.note) line.note = u.note;
    return line;
  });
}

export function formatRand(n: number): string {
  return "R" + n.toLocaleString("en-US");
}

export const COMPANY = {
  email: "voomcycles@gmail.com",
  phone: "+27 72 287 7798",
  factory: "Randburg, South Africa",
  office: "Willowmore, Eastern Cape",
};

export const WA_NUMBER = "27722877798";
export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
export const MSG = {
  general: "Hello VaVa Voom Cycles, I would like to enquire about your Terrier bicycle range.",
  product: (size: string) => `Hello VaVa Voom Cycles, I am interested in the Terrier ${size}. Please provide pricing, upgrade options and availability.`,
  performance29: "Hello VaVa Voom Cycles, I would like to enquire about the Terrier 29 Performance MTB. Please share current pricing, availability and ordering details.",
  designCatalogue: "Hello VaVa Voom Cycles, I would like to design and personalise my Terrier bicycle. Please send me your design catalogue.",
  studio: "Hello VaVa Voom Cycles, I would like to be notified when the Design Your Terrier studio launches.",
  wholesale: "Hello VaVa Voom Cycles, I am interested in becoming a wholesale customer or retail partner. Please contact me with a quotation.",
};
