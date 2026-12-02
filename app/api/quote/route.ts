import { NextResponse } from "next/server";
import { normalizeQuote, validateQuote } from "@/lib/quote";
import { sendQuoteEmail } from "@/lib/email";

/**
 * POST /api/quote
 * Receives the quote form as JSON, re-validates it on the server, and hands
 * it to the email layer. Configure delivery in lib/email.ts.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const quote = normalizeQuote(body);

  // Honeypot filled in: pretend success so bots don't retry.
  if (quote.website) return NextResponse.json({ ok: true });

  const errors = validateQuote(quote);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  try {
    await sendQuoteEmail(quote);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[quote] Delivery failed:", err);
    return NextResponse.json({ ok: false, error: "Could not send request" }, { status: 502 });
  }
}
