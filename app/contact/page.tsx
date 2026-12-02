import type { Metadata } from "next";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/content/site";
import { SERVICE_OPTIONS, type QuoteRequest } from "@/lib/quote";

export const metadata: Metadata = {
  title: "Contact and quotes",
  description: `Request an air or sea freight quote from ${site.legalName}, or get in touch by phone or email.`,
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.slice(0, 200) ?? "";

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  // Prefill from the home page quote card (?from=&to=&cargo=&mode=) or a service link (?service=).
  const service = first(params.service);
  const mode = first(params.mode);
  const initial: Partial<QuoteRequest> = {
    origin: first(params.from),
    destination: first(params.to),
    cargo: first(params.cargo),
    service: SERVICE_OPTIONS.some((s) => s.value === service)
      ? (service as QuoteRequest["service"])
      : mode === "sea"
        ? "sea-freight"
        : mode === "air"
          ? "air-import"
          : "",
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Request a quote"
        lede="Tell us about the shipment and we'll reply by email. Rather talk it through? Call us."
        compact
      />

      <section className="section section--flush-top" aria-label="Quote request and contact details">
        <div className="container contact-grid">
          <div id="quote" className="contact-grid__form">
            <QuoteForm initial={initial} />
          </div>

          <div className="contact-grid__side">
          <aside className="contact-card" aria-labelledby="contact-details-title">
            <h2 id="contact-details-title" className="h3">
              Contact details
            </h2>
            <dl>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>
                  <address>
                    {site.contact.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{site.contact.hours}</dd>
              </div>
            </dl>
          </aside>
          <MapPlaceholder />
          <section className="next-card" aria-labelledby="next-steps-title">
            <h2 id="next-steps-title" className="next-card__title">
              What happens next
            </h2>
            <ol className="next-card__steps">
              <li>We review your request and look at the routes and options.</li>
              <li>We reply by email with a quote, or with any questions we need answered first.</li>
              <li>Once you confirm, we book the shipment and keep you updated until delivery.</li>
            </ol>
          </section>
          </div>
        </div>
      </section>
    </>
  );
}
