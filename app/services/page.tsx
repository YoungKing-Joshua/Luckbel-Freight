import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { services } from "@/content/site";
import type { ImageSlot } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Air import, air export and sea freight from LuckBel Limited: booking, documentation, customs clearance coordination and delivery.",
};

const media: Partial<Record<string, ImageSlot>> = {
  "air-import": "airImport",
  "sea-freight": "seaFreight",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Freight by air and sea, with air import at the core."
        lede="Each service covers the whole journey: booking, documents, transport, clearance and delivery. You get one contact throughout."
      />

      <nav aria-label="Services on this page" className="container jump-links">
        {services.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.name}
          </a>
        ))}
      </nav>

      {services.map((s, i) => {
        const slot = media[s.id];
        const featured = i === 0;
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={`section service-detail ${featured ? "service-detail--feature" : ""}`}
          >
            <div className={`container ${slot ? "split" : "service-detail__solo"} ${slot && !featured ? "split--reverse" : ""}`}>
              {slot ? (
                <div className={`split__media ${featured ? "split__media--tall" : ""}`}>
                  <Photo slot={slot} sizes="(min-width: 960px) 45vw, 100vw" />
                </div>
              ) : null}
              <div className="split__body">
                <p className={`tag ${featured ? "" : "tag--muted"}`}>{s.short}</p>
                <h2 id={`${s.id}-title`} className={featured ? "h1" : "h2"}>
                  {s.name}
                </h2>
                <p className={featured ? "lede" : undefined}>{s.summary}</p>
                <h3 className="list-title">What&apos;s included</h3>
                <ul className="check-list">
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={`/contact?service=${s.id}#quote`} className="btn btn--accent">
                  Request {/^[aeiou]/i.test(s.name) ? "an" : "a"} {s.name.toLowerCase()} quote
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="section section--tint" aria-labelledby="quote-needs-title">
        <div className="container narrow">
          <h2 id="quote-needs-title" className="h2">
            What helps us quote quickly
          </h2>
          <ul className="check-list check-list--columns">
            <li>Origin and destination (city, airport or port)</li>
            <li>What the goods are, and how they&apos;re packed</li>
            <li>Number of pieces, weight and dimensions</li>
            <li>When the cargo is ready, and when it needs to arrive</li>
            <li>Any special handling: fragile, temperature-sensitive or dangerous goods</li>
            <li>Shipper details for imports, if you have them</li>
          </ul>
          <p>
            Don&apos;t have it all yet? <Link href="/contact#quote">Send what you know</Link> and we&apos;ll ask for the
            rest.
          </p>
        </div>
      </section>
    </>
  );
}
