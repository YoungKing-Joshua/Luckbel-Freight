import manifest from "@/public/images/manifest.json";

/**
 * Local images downloaded once by scripts/fetch-images.mjs.
 * Every entry is a placeholder until `placeholder` is set to false in
 * public/images/manifest.json (after swapping in a real photo).
 */
export type ImageSlot = keyof typeof manifest;

export type ImageMeta = {
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholder: boolean;
};

export function getImage(slot: ImageSlot): ImageMeta {
  const m = manifest[slot] as ImageMeta;
  return { src: m.src, alt: m.alt, width: m.width, height: m.height, placeholder: m.placeholder };
}
