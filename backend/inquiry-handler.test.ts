import { test } from "node:test";
import assert from "node:assert/strict";
import { handleInquiry } from "./inquiry-handler.ts";

const post = (body: string) => handleInquiry(new Request("http://x/api/inquiry", { method: "POST", body }));

test("rejects oversized bodies with 413", async () => {
  assert.equal((await post("x".repeat(10_001))).status, 413);
});

test("rejects bad JSON with 400 and incomplete inquiries with 422", async () => {
  assert.equal((await post("{oops")).status, 400);
  const res = await post("{}");
  assert.equal(res.status, 422);
  assert.equal((await res.json()).error, "invalid");
});

test("honeypot submissions are swallowed without delivery", async () => {
  assert.deepEqual(await (await post(JSON.stringify({ company: "bot" }))).json(), { delivered: false });
});
