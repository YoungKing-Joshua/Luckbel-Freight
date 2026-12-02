/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PRIVACY NOTICE: MUST BE REVIEWED BY LUCKBEL BEFORE LAUNCH.
 *
 *  This is a plain-language starting draft written for the website as built
 *  (a quote form, no tracking or advertising cookies). It is not legal
 *  advice. LuckBel must check it against how the company actually handles
 *  data and against the data-protection law that applies to it, and should
 *  have it reviewed by someone qualified before the site goes live.
 *
 *  Bracketed values come from content/site.ts (company details and the
 *  `privacy` block). Update this text whenever the site starts collecting
 *  anything new (analytics, newsletter sign-ups, chat, etc.).
 * ─────────────────────────────────────────────────────────────────────────
 */
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.legalName} handles the details you send through the quote form on this website.`,
};

export default function PrivacyPage() {
  const { contact, privacy } = site;

  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy notice"
        lede="What we collect when you request a quote, why we need it, and what we do with it."
        compact
      />

      <section className="section section--flush-top" aria-label="Privacy notice">
        <div className="container">
          <div className="prose">
          <p className="prose__meta">Last updated: {privacy.lastUpdated}</p>

          <h2>Who we are</h2>
          <p>
            This website is run by {site.legalName} (company no. {site.registration}), {contact.addressLines.join(", ")}.
            We are responsible for the personal information you send us through it.
          </p>

          <h2>What we collect</h2>
          <p>When you use the quote form, we collect:</p>
          <ul>
            <li>your name, and your company name if you give it;</li>
            <li>your email address, and your phone number if you give it;</li>
            <li>the shipment details you enter: origin, destination, a description of the cargo, weight, dimensions and ready date;</li>
            <li>anything else you choose to write in the message field.</li>
          </ul>
          <p>
            Please don&apos;t include sensitive personal information in the form. We don&apos;t need it to prepare a
            quote.
          </p>

          <h2>Why we use it</h2>
          <p>
            We use these details to prepare and send your quote, to answer questions about it, and, if you go ahead,
            to arrange your shipment. We don&apos;t use them for marketing, and we don&apos;t sell them.
          </p>

          <h2>How long we keep it</h2>
          <p>
            If you don&apos;t go ahead with a shipment, we keep your request for {privacy.retention} and then delete it.
            If you do go ahead, we keep shipment records for as long as we need them to deliver the service and to
            meet our legal, customs and accounting obligations.
          </p>

          <h2>Who we share it with</h2>
          <ul>
            <li>
              <strong>Service providers</strong> who help us run this website: {privacy.emailProvider}, which delivers
              form submissions to us by email, and {privacy.hostingProvider}, which hosts the site.
            </li>
            <li>
              <strong>Shipping partners</strong>, such as airlines, shipping lines, origin agents and customs
              authorities, but only when you ask us to arrange a shipment, and only the details they need to move it.
            </li>
          </ul>
          <p>We don&apos;t share your details with anyone else unless the law requires us to.</p>

          <h2>Cookies</h2>
          <p>This website doesn&apos;t use cookies for tracking or advertising.</p>

          <h2>Your choices</h2>
          <p>
            You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Contact
            us using the details below and we&apos;ll respond as soon as we can.
          </p>

          <h2>Contact us</h2>
          <p>
            Email <a href={`mailto:${contact.email}`}>{contact.email}</a>, call{" "}
            <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>, or write to {site.legalName},{" "}
            {contact.addressLines.join(", ")}.
          </p>

          <p className="prose__back">
            <Link href="/contact#quote" className="text-link">
              Back to the quote form
            </Link>
          </p>
          </div>
        </div>
      </section>
    </>
  );
}
