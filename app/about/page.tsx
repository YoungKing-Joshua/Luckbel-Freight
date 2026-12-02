import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.legalName}, a freight forwarder focused on air imports, with air export and sea freight services.`,
};

const principles = [
  {
    title: "One contact, start to finish",
    body: "The person who quotes your shipment stays with it. You don't explain things twice.",
  },
  {
    title: "Quotes you can read",
    body: "We set out what's included and what isn't, so the invoice matches what you agreed.",
  },
  {
    title: "Straight answers",
    body: "If something is delayed or a document is missing, we tell you early, along with what we're doing about it.",
  },
];

export default function AboutPage() {
  const { facts } = site;
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Freight forwarding, done carefully."
        lede={`${site.legalName} arranges air imports, air exports and sea freight from ${facts.baseLocation}.`}
        image="aboutBanner"
        imagePosition="50% 40%"
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container split">
          <div className="split__body">
            <h2 id="story-title" className="h2">
              Who we are
            </h2>
            <p>
              LuckBel was founded in {facts.foundedYear}. Over {facts.yearsInOperation} years, most of our work has
              been bringing goods in by air for businesses that need them on time and in good order.
            </p>
            <p>
              We also arrange air exports and sea freight, so customers can use one forwarder for the mix of shipments
              they actually have. {/* Replace or extend with LuckBel's own story. */}
            </p>
          </div>
          <div className="split__media">
            <Photo slot="warehouse" sizes="(min-width: 960px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="section section--tint section--compact" aria-labelledby="facts-title">
        <div className="container">
          <h2 id="facts-title" className="h2">
            At a glance
          </h2>
          <dl className="facts">
            <div>
              <dt>Years in operation</dt>
              <dd>{facts.yearsInOperation}</dd>
            </div>
            <div>
              <dt>Countries we ship from and to</dt>
              <dd>{facts.countriesServed}</dd>
            </div>
            <div>
              <dt>Shipments handled each year</dt>
              <dd>{facts.shipmentsHandled}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{facts.baseLocation}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section section--compact-bottom" aria-labelledby="principles-title">
        <div className="container">
          <div className="section-head">
            <h2 id="principles-title" className="h2">
              How we work
            </h2>
          </div>
          <ul className="principles">
            {principles.map((p) => (
              <li key={p.title}>
                <h3 className="h3">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="about-cta-title">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2 id="about-cta-title" className="h2">
                Let&apos;s talk about your next shipment.
              </h2>
              <p>Air import, air export or sea: send us the details and we&apos;ll reply with a quote.</p>
            </div>
            <div className="cta-panel__actions">
              <Link href="/contact#quote" className="btn btn--accent btn--lg">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
