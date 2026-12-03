import { test } from "node:test";
import assert from "node:assert/strict";
import en from "../dictionaries/en.ts";
import { mergeContent, safe } from "./merge.ts";
import { fieldsFrom, SKIP, type FieldDef } from "./generate.ts";

test("sanity arrays replace code arrays", () => {
  assert.deepEqual(mergeContent({ faq: [1, 2, 3] }, { faq: [1] }), { faq: [1] });
});

test("missing fields keep code", () => {
  assert.deepEqual(mergeContent({ a: "x", b: "y", n: { c: 1, d: 2 } }, { a: "z", n: { c: 9 } }), { a: "z", b: "y", n: { c: 9, d: 2 } });
});

test("null doc returns code", () => {
  const code = { a: "x" };
  assert.equal(mergeContent(code, null), code);
  assert.deepEqual(mergeContent({ a: "x" }, { a: null }), { a: "x" });
});

test("sanity system fields are ignored", () => {
  assert.deepEqual(mergeContent({ a: "x" }, { _id: "t", _type: "translations", _rev: "1", a: "y" }), { a: "y" });
});

test("falls back when fetch throws", async () => {
  assert.equal(await safe(() => Promise.reject(new Error("offline")), 7), 7);
  assert.equal(await safe(() => Promise.resolve(3), 7), 3);
});

test("fieldsFrom maps the en dictionary", () => {
  const fields = fieldsFrom(en, SKIP);
  const byName = (list: FieldDef[], name: string) => list.find((f) => f.name === name)!;
  assert.equal(fields.length, Object.keys(en).length - 1); // photos skipped
  assert.equal(byName(byName(fields, "journal").fields!, "articles"), undefined);
  const faq = byName(fields, "faq");
  assert.equal(faq.type, "object");
  const items = byName(faq.fields!, "items");
  assert.equal(items.type, "array");
  assert.deepEqual(items.of![0].fields!.map((f) => f.name), ["q", "a"]);
  const amenities = byName(byName(fields, "accommodation").fields!, "amenities");
  assert.equal(amenities.of![0].type, "string");
  // Long copy becomes a textarea; every string field is required.
  const intro = byName(fields, "intro").fields!;
  assert.equal(byName(intro, "p1").type, "text");
  assert.equal(byName(intro, "cta").type, "string");
  assert.equal(byName(intro, "cta").required, true);
});

import { resolveSlot, toPhoto, pick } from "./map.ts";

const sanityPhoto = { _id: "photo-pool1", category: "pool", ratio: "portrait", alt: { en: "Pool", id: "Kolam" }, image: { asset: { url: "https://cdn.sanity.io/images/x/production/abc.webp" }, hotspot: { x: 0.3, y: 0.6 } } };

test("toPhoto maps a sanity photo for the site", () => {
  assert.deepEqual(toPhoto(sanityPhoto, "id"), { id: "pool1", category: "pool", ratio: "portrait", src: "https://cdn.sanity.io/images/x/production/abc.webp", focus: "30% 60%", alt: "Kolam" });
});

test("alt text falls back to English, then empty", () => {
  assert.equal(toPhoto(sanityPhoto, "zh")!.alt, "Pool");
  assert.equal(pick({ id: "x" }, "zh"), "");
});

test("photo without an uploaded image is dropped", () => {
  assert.equal(toPhoto({ ...sanityPhoto, image: null }, "en"), null);
});

test("missing slot photo falls back", () => {
  const fallback = { id: "pool2", category: "pool", ratio: "portrait", src: "/images/villa/pool-2.webp", alt: "Pool" } as const;
  assert.equal(resolveSlot(null, "en", fallback), fallback);
  assert.equal(resolveSlot({ ...sanityPhoto, image: null }, "en", fallback), fallback);
  assert.equal(resolveSlot(sanityPhoto, "en", fallback).id, "pool1");
});
