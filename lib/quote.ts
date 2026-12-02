/**
 * Quote request shape and validation, shared by the client form and the
 * server route so both enforce the same rules.
 */

export const SERVICE_OPTIONS = [
  { value: "air-import", label: "Air import" },
  { value: "air-export", label: "Air export" },
  { value: "sea-freight", label: "Sea freight" },
] as const;

export type QuoteService = (typeof SERVICE_OPTIONS)[number]["value"];

export type QuoteRequest = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: QuoteService | "";
  origin: string;
  destination: string;
  cargo: string;
  weight: string;
  readyDate: string;
  message: string;
  /** Honeypot: must stay empty. Bots tend to fill every field. */
  website: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteRequest, string>>;

export const emptyQuote: QuoteRequest = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  origin: "",
  destination: "",
  cargo: "",
  weight: "",
  readyDate: "",
  message: "",
  website: "",
};

const LIMITS: Partial<Record<keyof QuoteRequest, number>> = {
  name: 100,
  company: 120,
  email: 200,
  phone: 40,
  origin: 120,
  destination: 120,
  cargo: 500,
  weight: 60,
  readyDate: 20,
  message: 2000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeQuote(input: unknown): QuoteRequest {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const out = { ...emptyQuote };
  for (const key of Object.keys(emptyQuote) as (keyof QuoteRequest)[]) {
    const v = src[key];
    (out as Record<string, string>)[key] = typeof v === "string" ? v.trim() : "";
  }
  return out;
}

export function validateQuote(q: QuoteRequest): QuoteErrors {
  const e: QuoteErrors = {};
  if (!q.name) e.name = "Please tell us your name.";
  if (!q.email) e.email = "We need an email address to send your quote.";
  else if (!EMAIL_RE.test(q.email)) e.email = "That email address doesn't look right.";
  if (q.phone && !/^[+()\d\s.-]{6,}$/.test(q.phone)) e.phone = "Use digits, spaces and + only.";
  if (!SERVICE_OPTIONS.some((s) => s.value === q.service)) e.service = "Choose the service you need.";
  if (!q.origin) e.origin = "Where is the cargo coming from?";
  if (!q.destination) e.destination = "Where is it going?";
  if (!q.cargo) e.cargo = "A short description helps us quote accurately.";
  if (q.readyDate && !/^\d{4}-\d{2}-\d{2}$/.test(q.readyDate)) e.readyDate = "Use the date picker format.";

  for (const [key, max] of Object.entries(LIMITS) as [keyof QuoteRequest, number][]) {
    if (!e[key] && q[key].length > max) e[key] = `Please keep this under ${max} characters.`;
  }
  return e;
}
