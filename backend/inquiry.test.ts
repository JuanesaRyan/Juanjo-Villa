import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeInquiry, validateInquiry } from "./inquiry.ts";

const today = "2026-12-02";
const valid = { name: "Guest", email: "guest@example.com", whatsapp: "+62 812 3456 7890", checkIn: "2026-12-10", checkOut: "2026-12-14", guests: "2", requests: "" };

test("valid inquiry has no errors", () => {
  assert.deepEqual(validateInquiry(normalizeInquiry(valid), today), {});
});

test("missing required fields are flagged", () => {
  const e = validateInquiry(normalizeInquiry({}), today);
  assert.equal(e.name, "required");
  assert.equal(e.checkOut, "required");
  assert.equal(e.requests, undefined);
});

test("bad email, phone, past check-in, reversed dates, zero guests", () => {
  const e = validateInquiry(normalizeInquiry({ ...valid, email: "nope", whatsapp: "12ab", checkIn: "2026-12-01", checkOut: "2026-11-30", guests: "0" }), today);
  assert.deepEqual(e, { email: "email", whatsapp: "phone", checkIn: "checkInPast", checkOut: "checkOutOrder", guests: "guests" });
});

test("same-day checkout rejected; non-string input ignored; long text capped", () => {
  const d = normalizeInquiry({ ...valid, checkOut: valid.checkIn, name: { x: 1 }, requests: "a".repeat(5000) });
  assert.equal(validateInquiry(d, today).checkOut, "checkOutOrder");
  assert.equal(d.name, "");
  assert.equal(d.requests.length, 2000);
});
