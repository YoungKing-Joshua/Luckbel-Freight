import Image from "next/image";
import { getImage, type ImageSlot } from "@/lib/images";

type Props = {
  slot: ImageSlot;
  /** Responsive sizes hint for next/image. */
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Override alt text for this usage (keep it meaningful). */
  alt?: string;
  /** CSS object-position, to keep the subject in frame for this crop. */
  position?: string;
};

/**
 * Fills its positioned parent (object-fit: cover). The parent sets the
 * aspect ratio so every slot is cropped consistently.
 * In development, placeholder photos get a small label so they're easy to spot.
 */
export function Photo({ slot, sizes, className, priority, alt, position }: Props) {
  const img = getImage(slot);
  return (
    <>
      <Image
        src={img.src}
        alt={alt ?? img.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={{ objectFit: "cover", objectPosition: position }}
      />
      {img.placeholder && process.env.NODE_ENV !== "production" ? (
        <span className="placeholder-flag" aria-hidden="true">
          Placeholder photo
        </span>
      ) : null}
    </>
  );
}
