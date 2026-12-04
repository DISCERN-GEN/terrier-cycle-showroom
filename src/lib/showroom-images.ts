import c12 from "@/assets/catalogue-2026-terrier-12.webp.asset.json";
import c14 from "@/assets/catalogue-2026-terrier-14.webp.asset.json";
import c16 from "@/assets/catalogue-2026-terrier-16.webp.asset.json";
import c18 from "@/assets/catalogue-2026-terrier-18.webp.asset.json";
import c20 from "@/assets/catalogue-2026-terrier-20.webp.asset.json";
import c22 from "@/assets/catalogue-2026-terrier-22.webp.asset.json";
import c24 from "@/assets/catalogue-2026-terrier-24.webp.asset.json";
import c26 from "@/assets/catalogue-2026-terrier-26.webp.asset.json";
import c27_5 from "@/assets/catalogue-2026-terrier-27-5.webp.asset.json";
import c29 from "@/assets/catalogue-2026-terrier-29.webp.asset.json";
import clowrider_upright from "@/assets/catalogue-2026-terrier-lowrider-upright-v2.webp.asset.json";
import clowrider_stretch from "@/assets/catalogue-2026-terrier-lowrider-stretch-v2.webp.asset.json";

import workshop from "@/assets/randburg-workshop.jpg.asset.json";
import studio from "@/assets/studio-configurator-teaser.png.asset.json";
import innovation from "@/assets/roadmap-auto-shift.jpg.asset.json";
import showroom from "@/assets/showroom-display.png.asset.json";

// Lovable: assign a new uploaded asset's .url to its named slot.
// Empty editorial slots stay hidden until an image is assigned.
export const images = {
  logo: "/showroom/brand-logo.webp",
  mark: "/showroom/brand-mark.webp",
  // Lovable: replace this catalogue slot independently of the widescreen hero.
  performance29Catalogue: c29.url,
  performance29: "/showroom/performance-29.webp",
  lowriderUpright: clowrider_upright.url,
  lowriderStretch: clowrider_stretch.url,
  workshop: workshop.url,
  designStudio: studio.url,
  innovation: innovation.url,
  range: showroom.url,
  engineeringDetail: "",
  brandStory: "",
  models: {
    "12": c12.url,
    "14": c14.url,
    "16": c16.url,
    "18": c18.url,
    "20": c20.url,
    "22": c22.url,
    "24": c24.url,
    "26": c26.url,
    "27-5": c27_5.url,
  },
};
