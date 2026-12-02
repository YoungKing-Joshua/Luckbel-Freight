import Link from "next/link";
import { Photo } from "@/components/Photo";
import { QuoteCard, ArrowIcon } from "@/components/QuoteCard";
import { services, site, steps } from "@/content/site";

export default function HomePage() {
  const [airImport, airExport, sea] = services;

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media">
          <Photo slot="hero" sizes="100vw" priority />
        </div>
        <div className="hero__inner container">
          <p className="eyebrow eyebrow--light">Air and sea freight</p>
          <h1 id="hero-title" className="hero__title">
            Air imports, handled end&nbsp;to&nbsp;end.
          </h1>
          <p className="hero__lede">
            LuckBel moves freight by air and sea, with air imports at the centre of what we do. One team follows each
            shipment from origin to your door.
          </p>
        </div>
        <div className="hero__card container">
          <QuoteCard />
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head">
            <h2 id="services-title" className="h2">
              Three services, one standard of care.
            </h2>
            <p className="section-head__lede">
              Most of our work is bringing cargo in by air. We do it often enough to know where shipments get stuck,
              and how to keep them moving.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card service-card--feature">
              <div className="service-card__media">
                <Photo slot="airImport" sizes="(min-width: 960px) 58vw, 100vw" />
              </div>
              <div className="service-card__body">
                <p className="tag">{airImport.short}</p>
                <h3 className="h3">{airImport.name}</h3>
                <p>{airImport.summary}</p>
                <Link href="/services#air-import" className="text-link">
                  How air import works <ArrowIcon />
                </Link>
              </div>
            </article>

            <article className="service-card">
              <div className="service-card__body">
                <p className="tag tag--muted">{airExport.short}</p>
                <h3 className="h3">{airExport.name}</h3>
                <p>{airExport.summary}</p>
                <Link href="/services#air-export" className="text-link">
                  About air export <ArrowIcon />
                </Link>
              </div>
            </article>

            <article className="service-card service-card--sea">
              <div className="service-card__media service-card__media--short">
                <Photo slot="seaFreight" sizes="(min-width: 960px) 38vw, 100vw" />
              </div>
              <div className="service-card__body">
                <p className="tag tag--muted">{sea.short}</p>
                <h3 className="h3">{sea.name}</h3>
                <p>{sea.summary}</p>
                <Link href="/services#sea-freight" className="text-link">
                  About sea freight <ArrowIcon />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── How a shipment works ─────────────────────────────── */}
      <section className="section section--tint" aria-labelledby="steps-title">
        <div className="container">
          <div className="section-head">
            <h2 id="steps-title" className="h2">
              How a shipment works
            </h2>
            <p className="section-head__lede">Four steps, with someone you can reach at every one of them.</p>
          </div>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title} className="step">
                <span className="step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="step__title">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── About preview ────────────────────────────────────── */}
      <section className="section" aria-labelledby="about-title">
        <div className="container split">
          <div className="split__media">
            <Photo slot="warehouse" sizes="(min-width: 960px) 45vw, 100vw" />
          </div>
          <div className="split__body">
            <p className="eyebrow">About LuckBel</p>
            <h2 id="about-title" className="h2">
              A forwarder you can actually reach.
            </h2>
            <p>
              {site.legalName} is based in {site.facts.baseLocation} and has been arranging freight for{" "}
              {site.facts.yearsInOperation} years. We&apos;re small enough that you deal with the same people from
              quote to delivery, and experienced enough to handle what comes up in between.
            </p>
            <Link href="/about" className="btn btn--ghost">
              More about us
            </Link>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <section className="section section--tight" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2 id="cta-title" className="h2">
                Have a shipment coming in?
              </h2>
              <p>Tell us where it&apos;s coming from and what it is. We&apos;ll come back with a clear quote.</p>
            </div>
            <div className="cta-panel__actions">
              <Link href="/contact#quote" className="btn btn--accent btn--lg">
                Request a quote
              </Link>
              <a href={`tel:${site.contact.phoneHref}`} className="cta-panel__phone">
                or call {site.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
