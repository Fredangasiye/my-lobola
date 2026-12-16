import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-ignore
import { htmlToText, parsePrices, fetchLivePrices, FALLBACK } from "../api/_prices.js";
// @ts-ignore
import handler from "../api/cattle-prices.js";

const row = (t: string, avg: string, lo: string, hi: string, unit: string, n: string) =>
  `<tr><td>${t}</td><td>R${avg}</td><td>R${lo} - R${hi}</td><td>${unit}</td><td>${n}</td></tr>`;
const PAGE = `<html><body><div>16 Dec 2026 03:00</div><div>Last Updated</div><h2>Cattle Market Prices</h2>
<table>${row("Cows with Calves", "18,632.35", "10,000.00", "34,534.00", "per head", "161 (5287 animals)")}
${row("Cows", "14,462.79", "5,600.00", "20,000.00", "per head", "43 (972 animals)")}
${row("Calves", "4,550.38", "1,000.00", "9,500.00", "per head", "32 (440 animals)")}
${row("Calves", "41.48", "28.00", "111.00", "per kg", "24 (895 animals)")}
${row("Cows", "44.16", "24.80", "115.00", "per kg", "5 (83 animals)")}</table>
<h2>Sheep Market Prices</h2><table>${row("Cows", "1.00", "1.00", "2.00", "per head", "1 (1 animals)")}</table>
<script>var x = "Cows R1";</script></body></html>`;

test("reads cow and calf prices and the date", () => {
  const p = parsePrices(htmlToText(PAGE));
  assert.equal(p.cowPerHead, 14463);
  assert.deepEqual(p.cowRange, [5600, 20000]);
  assert.equal(p.types[0].type, "Cows");
  assert.equal(p.types[1].avg, 18632);
  assert.equal(p.calfPerHead, 4550);
  assert.equal(p.cowPerKg, 44.16);
  assert.equal(p.calfPerKg, 41.48);
  assert.equal(p.asOf, "2026-12-16");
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
  assert.equal(p.cowPerHead, 14463);
});
