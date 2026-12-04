"use client";

import { useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { emptyInquiry, localToday, validateInquiry, type Inquiry, type InquiryErrors } from "@juanjo/backend/inquiry";
import type { Dictionary } from "@/lib/i18n";

type Props = { labels: Dictionary["form"]; whatsappNumber: string };
const noop = () => () => {};

type Status = "idle" | "sending" | "sent" | "handoff";

export function BookingForm({ labels, whatsappNumber }: Props) {
  const [data, setData] = useState<Inquiry>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  // Client-only value (undefined during prerender) so the static page never bakes in a date.
  const today = useSyncExternalStore(noop, localToday, () => undefined);

  const waLink = () => {
    const lines = [
      labels.waHeader,
      "",
      `${labels.name}: ${data.name}`,
      `${labels.email}: ${data.email}`,
      `${labels.whatsapp}: ${data.whatsapp}`,
      `${labels.checkIn}: ${data.checkIn}`,
      `${labels.checkOut}: ${data.checkOut}`,
      `${labels.guests}: ${data.guests}`,
      data.requests ? `${labels.requests}: ${data.requests}` : "",
    ].filter((l, i) => l || i === 1);
    const text = encodeURIComponent(lines.join("\n"));
    return whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${text}` : `https://wa.me/?text=${text}`;
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    if (errors[name as keyof Inquiry]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const now = localToday();
    const found = validateInquiry(data, now);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const honeypot = (e.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot, today: now }),
      });
      const json = (await res.json().catch(() => ({}))) as { delivered?: boolean };
      setStatus(res.ok && json.delivered ? "sent" : "handoff");
    } catch {
      // Network/back-end unavailable: WhatsApp handoff still works.
      setStatus("handoff");
    }
  };

  if (status === "sent" || status === "handoff") {
    return (
      <div className="form-result" role="status" aria-live="polite">
        <p className="form-result__title">{status === "sent" ? labels.sentTitle : labels.handoffTitle}</p>
        {status === "handoff" ? <p>{labels.handoffText}</p> : null}
        <a className="btn btn--whatsapp" href={waLink()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> {labels.handoffCta}
        </a>
        <p className="form-result__note">{labels.notConfirmed}</p>
        <button type="button" className="link-btn" onClick={() => { setData(emptyInquiry); setStatus("idle"); }}>{labels.reset}</button>
      </div>
    );
  }

  const field = (name: keyof Inquiry, label: string, props: Record<string, unknown> = {}, required = true) => {
    const err = errors[name];
    return (
      <div className={`field ${err ? "has-error" : ""}`}>
        <label htmlFor={`f-${name}`}>
          {label}{required ? <span className="req" aria-hidden="true"> *</span> : <span className="hint"> · {labels.requestsHint}</span>}
        </label>
        <input id={`f-${name}`} name={name} value={data[name]} onChange={onChange} required={required} aria-invalid={err ? true : undefined} aria-describedby={err ? `e-${name}` : undefined} {...props} />
        {err ? <p className="field__error" id={`e-${name}`}>{labels.errors[err]}</p> : null}
      </div>
    );
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {hasErrors ? <p className="form__summary" role="alert">{labels.errors.summary}</p> : null}
      <div className="form__grid">
        {field("name", labels.name, { autoComplete: "name" })}
        {field("email", labels.email, { type: "email", autoComplete: "email", spellCheck: false })}
        {field("whatsapp", labels.whatsapp, { type: "tel", autoComplete: "tel", placeholder: "+62 …", inputMode: "tel" })}
        {field("guests", labels.guests, { type: "number", min: 1, max: 99, inputMode: "numeric" })}
        {field("checkIn", labels.checkIn, { type: "date", min: today })}
        {field("checkOut", labels.checkOut, { type: "date", min: data.checkIn || today })}
      </div>
      <div className="field">
        <label htmlFor="f-requests">{labels.requests}<span className="hint"> · {labels.requestsHint}</span></label>
        <textarea id="f-requests" name="requests" rows={4} maxLength={2000} value={data.requests} onChange={onChange} />
      </div>
      {/* Honeypot: hidden from people, bots tend to fill it. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="form__note">{labels.notConfirmed}</p>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? labels.sending : labels.submit}
      </button>
    </form>
  );
}
