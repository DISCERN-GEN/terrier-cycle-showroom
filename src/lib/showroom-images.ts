import t12 from "@/assets/december-terrier-12.webp.asset.json";
import t14 from "@/assets/december-terrier-14.webp.asset.json";
import t16 from "@/assets/december-terrier-16.webp.asset.json";
import t18 from "@/assets/december-terrier-18.webp.asset.json";
import t20 from "@/assets/december-terrier-20.webp.asset.json";
import t22 from "@/assets/december-terrier-22.webp.asset.json";
import t24 from "@/assets/december-terrier-24.webp.asset.json";
import t26 from "@/assets/december-terrier-26.webp.asset.json";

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
  performance29Catalogue: "/showroom/performance-29.webp",
  performance29: "/showroom/performance-29.webp",
  lowriderUpright: "/showroom/lowrider-upright.webp",
  lowriderStretch: "/showroom/lowrider-stretch.webp",
  workshop: workshop.url,
  designStudio: studio.url,
  innovation: innovation.url,
  range: showroom.url,
  engineeringDetail: "",
  brandStory: "",
  models: {
    "12": t12.url,
    "14": t14.url,
    "16": t16.url,
    "18": t18.url,
    "20": t20.url,
    "22": t22.url,
    "24": t24.url,
    "26": t26.url,
    "27-5": "/showroom/performance-27-5-placeholder.svg",
  },
};
