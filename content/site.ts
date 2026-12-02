/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LuckBel site content: the one place to edit company facts.
 *
 *  Anything in [SQUARE BRACKETS] is a placeholder waiting for a real value.
 *  Replace the whole string, brackets included. Search the project for "["
 *  inside this file to find what's left.
 *
 *  Nothing here is invented: no statistics, clients or testimonials.
 *  Keep it that way unless you have real figures to show.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "LuckBel",
  legalName: "LuckBel Limited",
  tagline: "Air and sea freight, handled with care.",
  description:
    "LuckBel Limited arranges air imports, air exports and sea freight: booking, documentation, customs coordination and delivery, with one team following each shipment through.",

  /** Used for metadata, sitemap and robots. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // ── Facts to fill in ────────────────────────────────────────────────────
  facts: {
    yearsInOperation: "[YEARS]",
    foundedYear: "[YEAR FOUNDED]",
    countriesServed: "[NUMBER OF COUNTRIES]",
    shipmentsHandled: "[SHIPMENTS PER YEAR]",
    baseLocation: "[CITY, COUNTRY]",
  },

  // ── Contact details ─────────────────────────────────────────────────────
  contact: {
    phone: "[PHONE NUMBER]",
    /** Digits only with country code, for the tel: link, e.g. "+441234567890". */
    phoneHref: "[PHONE NUMBER]",
    email: "[EMAIL ADDRESS]",
    addressLines: ["[STREET ADDRESS]", "[CITY, POSTCODE]", "[COUNTRY]"],
    hours: "[OPENING HOURS, e.g. Mon–Fri, 08:00–18:00]",
  },

  /** Company registration details shown in the footer. */
  registration: "[COMPANY REGISTRATION NUMBER]",

  // ── Privacy notice (app/privacy/page.tsx) ───────────────────────────────
  privacy: {
    lastUpdated: "[DATE LAST UPDATED]",
    /** How long quote requests are kept when no shipment goes ahead. */
    retention: "[RETENTION PERIOD, e.g. 12 months]",
    /** The service that delivers form emails (see lib/email.ts). */
    emailProvider: "[EMAIL PROVIDER]",
    hostingProvider: "[WEBSITE HOSTING PROVIDER]",
  },
} as const;

/** True while a value is still a bracketed placeholder. */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceId = "air-import" | "air-export" | "sea-freight";

export const services: {
  id: ServiceId;
  name: string;
  short: string;
  summary: string;
  includes: string[];
}[] = [
  {
    id: "air-import",
    name: "Air import",
    short: "Our core service",
    summary:
      "Most of what we move comes in by air. We coordinate with the shipper and origin agent, book space, keep the paperwork straight, and see your cargo through arrival, clearance and on to your door.",
    includes: [
      "Collection and booking at origin through our partner network",
      "Air waybill and shipping documents checked before departure",
      "Arrival notification and customs clearance coordination",
      "Delivery from the airport to your warehouse or premises",
      "One point of contact from booking to delivery",
    ],
  },
  {
    id: "air-export",
    name: "Air export",
    short: "Outbound by air",
    summary:
      "When goods need to leave quickly, we arrange collection, export documentation and airline space, and keep you updated until the consignment lands.",
    includes: [
      "Collection from your premises",
      "Export documentation and airline booking",
      "Packing and labelling guidance",
      "Status updates through to arrival",
    ],
  },
  {
    id: "sea-freight",
    name: "Sea freight",
    short: "Full and shared containers",
    summary:
      "For larger or less urgent cargo, sea freight keeps costs down. We arrange full container (FCL) and shared container (LCL) shipments, with documentation and delivery at either end.",
    includes: [
      "Full container load (FCL) and less-than-container load (LCL)",
      "Bill of lading and shipping documentation",
      "Port-to-port or door-to-door arrangements",
      "Customs clearance coordination on arrival",
    ],
  },
];

export const steps = [
  {
    title: "Tell us what's moving",
    body: "Send the origin, destination and a description of the cargo. We reply with a clear quote and the options worth considering.",
  },
  {
    title: "We book and collect",
    body: "Once you confirm, we arrange collection, book space with the airline or carrier and check the documents before anything leaves.",
  },
  {
    title: "In transit",
    body: "We follow the shipment while it travels and tell you when something changes. You don't have to chase.",
  },
  {
    title: "Clearance and delivery",
    body: "On arrival we coordinate customs clearance and deliver to the address you've given us.",
  },
];
