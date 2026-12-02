import { Photo } from "./Photo";
import type { ImageSlot } from "@/lib/images";

type Props = {
  eyebrow: string;
  title: string;
  lede?: string;
  id?: string;
  /** With an image, the header becomes a short photo banner (same tint as the home hero). */
  image?: ImageSlot;
  /** object-position for the banner crop. */
  imagePosition?: string;
  /** Text header with less space below, for pages where the content should start sooner. */
  compact?: boolean;
};

/** Inner-page intro: a short tinted photo banner, or calm text on light blue. */
export function PageHeader({ eyebrow, title, lede, id = "page-title", image, imagePosition, compact }: Props) {
  if (image) {
    return (
      <section className="page-banner" aria-labelledby={id}>
        <div className="page-banner__media">
          <Photo slot={image} sizes="100vw" priority position={imagePosition} />
        </div>
        <div className="container page-banner__inner">
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h1 id={id} className="h1">
            {title}
          </h1>
          {lede ? <p className="page-banner__lede">{lede}</p> : null}
        </div>
      </section>
    );
  }

  return (
    <section className={`page-header ${compact ? "page-header--compact" : ""}`} aria-labelledby={id}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={id} className="h1">
          {title}
        </h1>
        {lede ? <p className="page-header__lede">{lede}</p> : null}
      </div>
    </section>
  );
}
