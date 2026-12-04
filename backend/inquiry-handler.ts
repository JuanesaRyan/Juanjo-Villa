import { normalizeInquiry, validateInquiry } from "./inquiry.ts";

/**
 * Reservation inquiry endpoint (mounted at /api/inquiry by the frontend).
 *
 * INTEGRATION POINT: set INQUIRY_WEBHOOK_URL (server-only env var) to forward
 * validated inquiries to your email service, CRM, Zapier/Make hook or booking engine.
 * Without it, the endpoint answers { delivered: false } and the UI hands the guest
 * off to WhatsApp instead. It never confirms a reservation.
 */
export async function handleInquiry(request: Request): Promise<Response> {
  const raw = await request.text();
  if (raw.length > 10_000) return Response.json({ error: "too_large" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  // Honeypot filled: pretend success without forwarding.
  if (typeof fields.company === "string" && fields.company) return Response.json({ delivered: false });

  const inquiry = normalizeInquiry(body);
  // Accept the guest's local "today" but never trust it beyond one day of the server's clock.
  const serverYesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const clientToday = typeof fields.today === "string" ? fields.today : "";
  const today = clientToday > serverYesterday ? clientToday.slice(0, 10) : serverYesterday;

  const errors = validateInquiry(inquiry, today);
  if (Object.keys(errors).length) return Response.json({ error: "invalid", fields: errors }, { status: 422 });

  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (!webhook) return Response.json({ delivered: false, reason: "not_configured" });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "reservation_inquiry", receivedAt: new Date().toISOString(), ...inquiry }),
      signal: AbortSignal.timeout(8000),
    });
    return Response.json({ delivered: res.ok });
  } catch {
    return Response.json({ delivered: false, reason: "upstream_error" });
  }
}
