import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Air import, air export and sea freight from LuckBel Limited: booking, documentation, customs clearance coordination and delivery.",
};

type Service = (typeof services)[number];

/** Shared text block for each service: tag, title, summary, inclusions, quote button. */
function ServiceBody({ s, featured, onDark }: { s: Service; featured?: boolean; onDark?: boolean }) {
  return (
    <>
      <p className={`tag ${featured ? "" : onDark ? "tag--on-dark" : "tag--muted"}`}>{s.short}</p>
      <h2 id={`${s.id}-title`} className={featured ? "h1" : "h2"}>
        {s.name}
      </h2>
      <p className={featured ? "lede" : undefined}>{s.summary}</p>
      <h3 className="list-title">What&apos;s included</h3>
      <ul className={`check-list ${onDark ? "check-list--on-dark" : ""}`}>
        {s.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link href={`/contact?service=${s.id}#quote`} className="btn btn--accent">
        Request {/^[aeiou]/i.test(s.name) ? "an" : "a"} {s.name.toLowerCase()} quote
      </Link>
    </>
  );
}

export default function ServicesPage() {
  const [airImport, airExport, sea] = services;

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Freight by air and sea, with air import at the core."
        lede="Each service covers the whole journey: booking, documents, transport, clearance and delivery. You get one contact throughout."
        image="servicesBanner"
        imagePosition="50% 38%"
      />

      <nav aria-label="Services on this page" className="container jump-links">
        {services.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.name}
          </a>
        ))}
      </nav>

      {/* Air import: image left, largest treatment. */}
      <section id={airImport.id} aria-labelledby={`${airImport.id}-title`} className="section service-detail">
        <div className="container split">
          <div className="split__media split__media--tall">
            <Photo slot="airImport" sizes="(min-width: 860px) 45vw, 100vw" position="62% 40%" />
          </div>
          <div className="split__body">
            <ServiceBody s={airImport} featured />
          </div>
        </div>
      </section>

      {/* Air export: wide photo banner with the text set over it. */}
      <section id={airExport.id} aria-labelledby={`${airExport.id}-title`} className="service-banner">
        <div className="service-banner__media">
          <Photo slot="airExport" sizes="100vw" position="60% 45%" />
        </div>
        <div className="container service-banner__inner">
          <div className="service-banner__body">
            <ServiceBody s={airExport} onDark />
          </div>
        </div>
      </section>

      {/* Sea freight: image on the opposite side from air import. */}
      <section id={sea.id} aria-labelledby={`${sea.id}-title`} className="section service-detail">
        <div className="container split split--reverse">
          <div className="split__media">
            <Photo slot="seaFreight" sizes="(min-width: 860px) 45vw, 100vw" />
          </div>
          <div className="split__body">
            <ServiceBody s={sea} />
          </div>
        </div>
      </section>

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
