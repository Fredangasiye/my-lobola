import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-ignore
import { htmlToText, parsePrices, fetchLivePrices, FALLBACK } from "../api/_prices.js";
// @ts-ignore
import handler from "../api/cattle-prices.js";

const PAGE = `<html><body><h1>Market Prices</h1><p>Last Updated: 15 Dec 2026 03:00</p>
<h2>Per Head</h2><div><span>Cows</span><strong>R14,354.76</strong><small>Range: R5,600.00 - R20,000.00</small><small>42 listings</small></div>
<div><span>Calves</span><strong>R4,550.38</strong><small>Range: R1,000.00 - R9,500.00</small></div>
<h2>Per kg</h2><div><span>Calves</span><strong>R41.48</strong></div><div><span>Cows</span><strong>R44.16</strong></div>
<script>var x = "Cows R1";</script></body></html>`;

test("reads cow and calf prices and the date", () => {
  const p = parsePrices(htmlToText(PAGE));
  assert.equal(p.cowPerHead, 14355);
  assert.deepEqual(p.cowRange, [5600, 20000]);
  assert.equal(p.calfPerHead, 4550);
  assert.equal(p.cowPerKg, 44.16);
  assert.equal(p.calfPerKg, 41.48);
  assert.equal(p.asOf, "2026-12-15");
});

test("returns null when the page has no prices", () => {
  assert.equal(parsePrices(htmlToText("<p>Sorry, down for maintenance</p>")), null);
});

function mockRes() {
  const r: any = { headers: {}, code: 0, body: null };
  r.setHeader = (k: string, v: string) => (r.headers[k] = v);
  r.status = (c: number) => ((r.code = c), r);
  r.json = (b: any) => ((r.body = b), r);
  return r;
}

test("endpoint falls back to last checked figures when the source fails", async () => {
  const orig = globalThis.fetch;
  globalThis.fetch = (async () => ({ ok: false, status: 503, text: async () => "" })) as any;
  try {
    const res = mockRes();
    await handler({ method: "GET", headers: {} }, res);
    assert.equal(res.code, 200);
    assert.equal(res.body.live, false);
    assert.equal(res.body.cowPerHead, FALLBACK.cowPerHead);
    assert.match(res.body.source, /Digikraal/);
  } finally {
    globalThis.fetch = orig;
  }
});

test("fetchLivePrices parses a live page", async () => {
  const p = await fetchLivePrices(async () => ({ ok: true, status: 200, text: async () => PAGE }) as any);
  assert.equal(p.cowPerHead, 14355);
});
