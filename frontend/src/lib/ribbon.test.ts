import { test } from "node:test";
import assert from "node:assert/strict";
import { wrapLoop } from "./ribbon.ts";

test("wrapLoop keeps the position inside one copy of the strip", () => {
  assert.equal(wrapLoop(50, 1000), 50);
  assert.equal(wrapLoop(1000, 1000), 0);
  assert.equal(wrapLoop(1250, 1000), 250);
});

test("wrapLoop lets the user drag past the start (left) without hitting a wall", () => {
  assert.equal(wrapLoop(-1, 1000), 999);
  assert.equal(wrapLoop(-1250, 1000), 750);
});

test("wrapLoop with no measured width leaves the position alone", () => {
  assert.equal(wrapLoop(42, 0), 42);
});
