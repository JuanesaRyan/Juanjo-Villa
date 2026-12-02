/**
 * Design-system guard: pins the owner-approved palette, the retired colours,
 * AA contrast of the text pairs the site uses, and logo files without live text.
 * Spec: docs/superpowers/specs/2026-12-02-arch-and-stone-redesign-design.md
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const css = readFileSync(path.join(root, "src/app/globals.css"), "utf8");

const palette = {
  "--cream": "#F3EEE8",
  "--stone": "#EAE2D8",
  "--mocha": "#9E7C63",
  "--mocha-ink": "#7A5C47",
  "--taupe": "#D9C7B4",
  "--espresso": "#3B2F28",
  "--muted": "#665E57",
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

test("palette tokens are defined with the approved hex values", () => {
  for (const [token, hex] of Object.entries(palette)) {
    assert.match(css, new RegExp(`${token}:\\s*${hex}\\b`, "i"), `${token} should be ${hex}`);
  }
});

test("retired forest/bronze colours are gone from src", () => {
  const offenders = walk(path.join(root, "src"))
    .filter((f) => /\.(css|tsx?|svg)$/.test(f) && !f.endsWith("design.test.ts"))
    .filter((f) => /#263D32|#A68B65|#1b2c24|--forest|--bronze/i.test(readFileSync(f, "utf8")));
  assert.deepEqual(offenders, []);
});

test("text pairs meet WCAG AA 4.5:1", () => {
  const pairs: [string, string][] = [
    ["--espresso", "--cream"], ["--espresso", "--stone"], ["--mocha-ink", "--cream"], ["--mocha-ink", "--stone"],
    ["--muted", "--cream"], ["--muted", "--stone"], ["--cream", "--espresso"], ["--taupe", "--espresso"],
  ];
  for (const [fg, bg] of pairs) {
    const ratio = contrast(palette[fg as keyof typeof palette], palette[bg as keyof typeof palette]);
    assert.ok(ratio >= 4.5, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
  }
});

test("brand SVGs carry the mocha mark and no live text", () => {
  const files = [path.join(root, "src/app/icon.svg"), ...readdirSync(path.join(root, "public/brand")).map((f) => path.join(root, "public/brand", f))];
  for (const f of files) {
    const svg = readFileSync(f, "utf8");
    assert.doesNotMatch(svg, /<text/i, `${path.basename(f)} has live <text>`);
    assert.match(svg, /#9E7C63|#F3EEE8/i, `${path.basename(f)} lacks brand colours`);
  }
});
