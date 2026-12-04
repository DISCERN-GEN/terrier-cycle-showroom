import { images } from "./showroom-images";

export type ProductStatus = "Available" | "Coming Soon" | "In Development" | "Not Currently Listed";

export interface Product {
  slug: string;
  size: string; // display, e.g. 27.5"
  wheel: number;
  name: string;
  status: ProductStatus;
  basePrice: number;
  image: string;
  flagship: boolean;
  stage: string;
  description: string;
}

export const frameColours = [{name:"Charcoal Black",hex:"#252525"},{name:"Arctic White",hex:"#FFFFFF"}] as const;
export const accentColours = [
{name:"Acid Lime",hex:"#B7F900"},{name:"Red",hex:"#EF2525"},{name:"Royal Blue",hex:"#1456D9"},
{name:"Turquoise",hex:"#00BBD4"},{name:"Orange",hex:"#FF7800"},{name:"Yellow",hex:"#FFDC00"},
{name:"Purple",hex:"#8129C7"},{name:"Magenta",hex:"#DF1990"},{name:"Forest Green",hex:"#167743"},
{name:"Pink",hex:"#FF83BD"},{name:"Silver",hex:"#B8BEC5"},{name:"Gold",hex:"#CDA434"}
] as const;
export const colourDescription = "Frame base: Charcoal Black or Arctic White. Any custom-mixed accent colour is available; the 12 displayed colours are examples, not limits.";
export const performance29 = {slug:"29",name:"Terrier 29 Performance MTB",size:'29"',wheel:29,basePrice:3890,image:images.performance29Catalogue,description:"Full-suspension competition MTB with 12-speed (1×12) drivetrain.",flagship:true,stage:"Competition performance",status:"Available" as const};
const BMX_EQUIPMENT = ["Kids’ BMX-style frame", "Training wheels", "Single speed"];
const HARDTAIL_EQUIPMENT = [
  "Sloping top tube and thicker down tube",
  "Basic front shock fork",
  "Medium-fat tyres",
  "3×7 (21-speed) drivetrain",
  "No disc brakes",
];
const FLAGSHIP_EQUIPMENT = [
  "Full-suspension competition MTB frame",
  "Performance front suspension fork",
  "Disc brakes",
  "Tyre upgrade",
  "1x12 (12-speed) drivetrain",
];

export const products: Product[] = [
  {
    slug: "12",
    size: '12"',
    wheel: 12,
    name: "Terrier 12",
    status: "Available",
    basePrice: 380,
    image: images.models["12"],
    flagship: false,
    stage: "First bike",
    description: "Kids’ BMX-style first bike with training wheels.",
  },
  {
    slug: "14",
    size: '14"',
    wheel: 14,
    name: "Terrier 14",
    status: "Available",
    basePrice: 520,
    image: images.models["14"],
    flagship: false,
    stage: "Developing confidence",
    description:
      "Kids’ BMX-style bike with training wheels for riders moving up from a smaller first bike.",
  },
  {
    slug: "16",
    size: '16"',
    wheel: 16,
    name: "Terrier 16",
    status: "Available",
    basePrice: 720,
    image: images.models["16"],
    flagship: false,
    stage: "Growing independence",
    description: "Kids’ BMX-style bike with training wheels, the largest in the Terrier BMX range.",
  },
  {
    slug: "18",
    size: '18"',
    wheel: 18,
    name: "Terrier 18",
    status: "Available",
    basePrice: 920,
    image: images.models["18"],
    flagship: false,
    stage: "Growing riders",
    description:
      "Compact junior hardtail with front suspension, medium-fat tyres and 21-speed (3×7) gearing.",
  },
  {
    slug: "20",
    size: '20"',
    wheel: 20,
    name: "Terrier 20",
    status: "Available",
    basePrice: 1290,
    image: images.models["20"],
    flagship: false,
    stage: "Bigger riding",
    description:
      "Junior hardtail with a sloping top tube, front suspension and 21-speed (3×7) gearing.",
  },
  {
    slug: "22",
    size: '22"',
    wheel: 22,
    name: "Terrier 22",
    status: "Available",
    basePrice: 1490,
    image: images.models["22"],
    flagship: false,
    stage: "Stepping up",
    description:
      "Junior hardtail with a thicker down tube, medium-fat tyres and 21-speed (3×7) gearing.",
  },
  {
    slug: "24",
    size: '24"',
    wheel: 24,
    name: "Terrier 24",
    status: "Available",
    basePrice: 1690,
    image: images.models["24"],
    flagship: false,
    stage: "Progressing riders",
    description:
      "Youth hardtail with front suspension, medium-fat tyres and 21-speed (3×7) gearing.",
  },
  {
    slug: "26",
    size: '26"',
    wheel: 26,
    name: "Terrier 26",
    status: "Available",
    basePrice: 1890,
    image: images.models["26"],
    flagship: false,
    stage: "Larger platform",
    description:
      "Larger hardtail with front suspension and standard 21-speed (3×7) gearing. A 28-speed upgrade is available.",
  },
  {
    slug: "27-5",
    size: '27.5"',
    wheel: 27.5,
    name: "Terrier 27.5",
    status: "Available",
    basePrice: 3250,
    image: images.models["27-5"],
    flagship: true,
    stage: "Trail performance",
    description:
      "A more affordable full-suspension competition MTB than the lightweight Terrier 29, with a performance suspension fork, disc brakes and 1×12 gearing.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function baseEquipment(p: Product): string[] {
  if (p.flagship) return FLAGSHIP_EQUIPMENT;
  return p.wheel <= 16 ? BMX_EQUIPMENT : HARDTAIL_EQUIPMENT;
}

export interface UpgradeLine {
  name: string;
  /** null = price on request */
  price: number | null;
  note?: string;
}

const UPGRADES: { name: string; price: number | null; note?: string; only26?: boolean }[] = [
  { name: "Advanced single-crown fork with shocks", price: 350, note: "Replacement fork" },
  { name: "Advanced double-crown fork with shocks", price: 450, note: "Replacement fork" },
  { name: "Disc brakes", price: 300 },
  { name: "Hydraulic disc brakes", price: null, note: "Alternative to disc brakes" },
  { name: "Tyre upgrade", price: 250 },
  { name: "28-speed", price: 350, only26: true },
  {
    name: "Full package",
    price: 750,
    note: "Double-crown fork, disc brakes and tyre upgrade. Excludes the 28-speed.",
  },
];

/** Display-only price list. Empty for the flagship. */
export function upgradesFor(p: Product): UpgradeLine[] {
  if (p.flagship) return [];
  const half = p.wheel <= 16;
  return UPGRADES.filter((u) => !u.only26 || p.wheel === 26).map((u) => {
    const line: UpgradeLine = {
      name: u.name,
      price: u.price === null ? null : half ? u.price / 2 : u.price,
    };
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
  product: (size: string) =>
    `Hello VaVa Voom Cycles, I am interested in the Terrier ${size}. Please provide pricing, upgrade options and availability.`,
  performance29:
    "Hello VaVa Voom Cycles, I would like to enquire about the Terrier 29 Performance MTB. Please share current pricing, availability and ordering details.",
  designCatalogue:
    "Hello VaVa Voom Cycles, I would like to design and personalise my Terrier bicycle. Please send me your design catalogue.",
  studio:
    "Hello VaVa Voom Cycles, I would like to be notified when the Design Your Terrier studio launches.",
  wholesale:
    "Hello VaVa Voom Cycles, I am interested in becoming a wholesale customer or retail partner. Please contact me with a quotation.",
};

export const lowriderRange = {
  fromPrice: 720,
  wheels: "16″–20″",
  frames: "Medium and Large",
  colours: "Charcoal Black or Arctic White",
};

export const lowriders = [
  {
    slug: "lowrider-upright",
    name: "Terrier Lowrider Upright",
    image: images.lowriderUpright,
    description: "High swept-back bars and a compact cruiser frame for an upright riding position.",
  },
  {
    slug: "lowrider-stretch",
    name: "Terrier Lowrider Stretch",
    image: images.lowriderStretch,
    description: "A long, low chopper frame with forward-set pedals and an extended chainline.",
  },
];

export function getLowrider(slug: string) {
  return lowriders.find((model) => model.slug === slug);
}

export function getCatalogueModel(slug: string) {
  return slug === "29" ? performance29 : getProduct(slug) ?? getLowrider(slug);
}

export function lowriderMessage(name: string) {
  return `Hello VaVa Voom Cycles, I’m interested in the ${name}. Please confirm wheel size, frame options, pricing and availability.`;
}
