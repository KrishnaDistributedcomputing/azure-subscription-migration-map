import Image from "next/image";
import type { DemoProduct } from "@/lib/food-demo";
import { foodPhotos } from "@/lib/food-photos";
import loafImage from "../../public/images/food/sourdough.webp";
import bunImage from "../../public/images/food/cinnamon-buns.webp";
import cookieImage from "../../public/images/food/cookies.webp";

const images = { loaf: loafImage, bun: bunImage, cookie: cookieImage };

export function FoodPhoto({ kind, priority = false, sizes = "(max-width: 480px) 140px, (max-width: 800px) 50vw, 350px" }: {
  kind: DemoProduct["art"]; priority?: boolean; sizes?: string;
}) {
  const photo = foodPhotos[kind];
  return <div className={`food-photo food-photo-${kind}`}><Image src={images[kind]} alt={photo.alt} fill sizes={sizes} priority={priority} /></div>;
}

export function FoodPhotoCredits() {
  return <details className="food-photo-credits"><summary>Openly licensed photography &amp; credits</summary>
    <p>Illustrative photographs, not actual SocialDesk merchant products. Resized and converted to WebP; the cinnamon photograph is cropped. Display crops and subtle color overlays are also applied. No photographer endorsement is implied.</p>
    <ul>{Object.values(foodPhotos).map(photo => <li key={photo.src}><a href={photo.source} target="_blank" rel="noreferrer">{photo.title}</a> by {photo.author}, <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>.</li>)}</ul>
    <p>The adapted sourdough photograph remains available under CC BY-SA 4.0. Image licenses apply to the photographs, not to the application as a whole.</p>
  </details>;
}
