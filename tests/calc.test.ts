import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, defaultAnswers, rand, clampCowValue, MIN_COWS } from "../client/src/lib/calc.ts";

test("default answers give 10 cows plus the mother's cow", () => {
  const e = estimate({ ...defaultAnswers, culture: "zulu" });
  assert.equal(e.cows, 11);
  assert.equal(e.lowCows, 10);
  assert.equal(e.highCows, 13);
  assert.equal(e.mid, 11 * 6000);
});

test("factors move the count", () => {
  const e = estimate({ ...defaultAnswers, culture: "xhosa", education: "postgrad", work: "professional", family: "royal", mothersCow: false });
  assert.equal(e.cows, 10 + 2 + 2 + 3);
});

test("never goes below the minimum", () => {
  const e = estimate({ ...defaultAnswers, children: "two-plus", mothersCow: false });
  assert.ok(e.cows >= MIN_COWS);
  const e2 = estimate({ ...defaultAnswers, children: "two-plus", mothersCow: false, cowValue: 100 });
  assert.equal(e2.cowValue, 1000);
});

test("factor list adds up to the total", () => {
  const e = estimate({ ...defaultAnswers, education: "degree", children: "one", virgin: "yes" });
  assert.equal(e.factors.reduce((s, f) => s + f.cows, 0), e.cows);
});

test("rand formatting", () => {
  assert.equal(rand(66000), "R66 000");
  assert.equal(clampCowValue(6234), 6000);
  assert.equal(clampCowValue(NaN), 6000);
});
