import { images } from "@/lib/showroom-images";

export function BrandLogo() {
  return <img src={images.logo} alt="Terrier Cycles" width={253} height={61} className="h-9 w-auto sm:h-11" />;
}
