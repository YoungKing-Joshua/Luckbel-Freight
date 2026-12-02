// Server-side only: imported by app/api/quote/route.ts. Never import from a client component.
import { SERVICE_OPTIONS, type QuoteRequest } from "./quote";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  EMAIL DELIVERY: configure here.
 *
 *  Out of the box, quote requests are logged to the server console and the
 *  user sees a success message. To have them emailed:
 *
 *  Option A: Resend (already wired up, no extra package needed)
 *    1. Create an account at resend.com and verify your sending domain.
 *    2. Set these environment variables (.env.local, or your host's settings):
 *         RESEND_API_KEY=re_...
 *         QUOTE_TO_EMAIL=quotes@yourdomain.com    (where requests should go)
 *         QUOTE_FROM_EMAIL=website@yourdomain.com (a verified sender)
 *    3. Restart the server. That's it.
 *
 *  Option B: any other provider (Postmark, SendGrid, SES, SMTP…)
 *    Replace the body of `deliver()` below. Keep the signature: return
 *    normally on success, throw on failure.
 * ─────────────────────────────────────────────────────────────────────────
 */

export async function sendQuoteEmail(q: QuoteRequest): Promise<{ delivered: boolean }> {
  const subject = `Quote request: ${serviceLabel(q.service)}, ${q.origin} → ${q.destination}`;
  const text = formatText(q);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.warn(
      "[quote] Email provider not configured (see lib/email.ts). Request logged only:\n" + subject + "\n" + text
    );
    return { delivered: false };
  }

  await deliver({ apiKey, to, from, replyTo: q.email, subject, text });
  return { delivered: true };
}

async function deliver(msg: { apiKey: string; to: string; from: string; replyTo: string; subject: string; text: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${msg.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: msg.from,
      to: [msg.to],
      reply_to: msg.replyTo,
      subject: msg.subject,
      text: msg.text,
    }),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}: ${await res.text()}`);
}

function serviceLabel(value: string) {
  return SERVICE_OPTIONS.find((s) => s.value === value)?.label ?? value;
}

function formatText(q: QuoteRequest) {
  const rows: [string, string][] = [
    ["Service", serviceLabel(q.service)],
    ["From", q.origin],
    ["To", q.destination],
    ["Cargo", q.cargo],
    ["Weight / dimensions", q.weight],
    ["Ready date", q.readyDate],
    ["Name", q.name],
    ["Company", q.company],
    ["Email", q.email],
    ["Phone", q.phone],
    ["Message", q.message],
  ];
  return rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
}
