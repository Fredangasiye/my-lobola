import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-ignore plain JS module
import { localAnswer } from "../api/_wisdom.js";
// @ts-ignore plain JS module
import handler from "../api/uncle-wisdom.js";

test("local answers match topics", () => {
  assert.match(localAnswer("How do we start lobola negotiations?"), /letter/);
  assert.match(localAnswer("Can we pay lobola in instalments?"), /rarely paid all at once/);
  assert.match(localAnswer("Who should be in my negotiating team?"), /abakhongi/);
  assert.match(localAnswer("What gifts do we bring after lobola?"), /izibizo/);
  assert.match(localAnswer("I'm not African. How should I approach lobola?"), /humility/);
  assert.match(localAnswer("which cattle is best"), /joining two families/); // "hi" inside "which" must not greet
});

function fakeRes() {
  const r: any = { headers: {}, code: 0, body: null };
  r.setHeader = (k: string, v: string) => (r.headers[k] = v);
  r.status = (c: number) => ((r.code = c), r);
  r.json = (b: unknown) => ((r.body = b), r);
  return r;
}

test("handler falls back to built-in answers without an AI key", async () => {
  delete process.env.OPENROUTER_API_KEY;
  const res = fakeRes();
  await handler({ method: "POST", body: { question: "Can we pay in instalments?" }, headers: {} }, res);
  assert.equal(res.code, 200);
  assert.equal(res.body.source, "guide");
});

test("handler rejects empty questions and other methods", async () => {
  const res = fakeRes();
  await handler({ method: "POST", body: { question: "  " }, headers: {} }, res);
  assert.equal(res.code, 400);
  const res2 = fakeRes();
  await handler({ method: "DELETE", headers: {} }, res2);
  assert.equal(res2.code, 405);
});
