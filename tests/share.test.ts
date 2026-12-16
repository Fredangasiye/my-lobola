import { test } from "node:test";
import assert from "node:assert/strict";
import { encodeAnswers, decodeAnswers } from "../client/src/lib/shareLink.ts";
import { defaultAnswers } from "../client/src/lib/calc.ts";

test("a shared estimate link round-trips the answers", () => {
  const a = { ...defaultAnswers, culture: "zulu", education: "degree" as const, work: "professional" as const, virgin: "yes" as const, mothersCow: false, cowValue: 14500 };
  assert.deepEqual(decodeAnswers(encodeAnswers(a)), a);
});

test("bad values in a shared link fall back safely", () => {
  const d = decodeAnswers("c=klingon&e=wizard&p=99999999&m=0")!;
  assert.equal(d.culture, "mixed");
  assert.equal(d.education, "skip");
  assert.equal(d.cowValue, 50000);
  assert.equal(d.mothersCow, false);
  assert.equal(decodeAnswers("hello=1"), null);
});
