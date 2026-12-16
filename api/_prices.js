// Live cattle prices for the estimate. Reads the public market-prices page on
// Digikraal (a South African livestock marketplace), which shows average asking
// prices from its current listings. If the page can't be read or parsed, the
// last checked figures below are used and labelled as such.

export const SOURCE_NAME = "Digikraal market prices";
export const SOURCE_URL = "https://www.digikraal.co.za/market-prices";

// Last checked: Digikraal, updated 16 Dec 2026.
export const FALLBACK = {
  cowPerHead: 14463,
  cowRange: [5600, 20000],
  calfPerHead: 4550,
  cowPerKg: 44.16,
  calfPerKg: 41.48,
  types: [
    { type: "Cows", avg: 14463, low: 5600, high: 20000 },
    { type: "Cows with Calves", avg: 18632, low: 10000, high: 34534 },
    { type: "Pregnant Cows", avg: 16755, low: 5000, high: 22500 },
    { type: "Heifers", avg: 13017, low: 3950, high: 20500 },
    { type: "Oxen", avg: 12722, low: 8500, high: 16500 },
    { type: "Bulls", avg: 31943, low: 7000, high: 85000 },
    { type: "Calves", avg: 4550, low: 1000, high: 9500 },
  ],
  asOf: "2026-12-16",
};

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

export function htmlToText(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&#039;/g, "'")
    .replace(/&middot;/g, "·")
    .replace(/[ \t\r]+/g, " ")
    .replace(/\n\s*/g, "\n")
    .replace(/\n+/g, "\n")
    .trim();
}

function money(s) {
  const n = Number(String(s).replace(/[\s,]/g, ""));
  return Number.isFinite(n) ? n : NaN;
}

export function parseDate(text) {
  const m = text.match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})(?:\s+\d{1,2}:\d{2})?\s*\n?\s*Last Updated/i) ||
    text.match(/Last Updated[:\s]*(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/i);
  if (!m) return null;
  const month = MONTHS[m[2].toLowerCase()];
  if (month === undefined) return null;
  return new Date(Date.UTC(Number(m[3]), month, Number(m[1]))).toISOString().slice(0, 10);
}

// Rows on the page read: type, average, range, unit, listings.
// e.g. "Cows\nR14,462.79\nR5,600.00 - R20,000.00\nper head\n43 (972 animals)"
const ROW = /(^|\n)([A-Za-z][A-Za-z0-9 \-]{1,40})\nR\s?([\d,]+(?:\.\d+)?)\nR\s?([\d,]+(?:\.\d+)?)\s*[-–]\s*R\s?([\d,]+(?:\.\d+)?)\n(per head|per kg)\n(\d+)\s*\((\d+) animals\)/g;

export function parseRows(text) {
  const from = text.search(/Cattle Market Prices/i);
  if (from < 0) return [];
  const to = text.slice(from + 10).search(/(Sheep|Goats?) Market Prices/i);
  const part = text.slice(from, to < 0 ? undefined : from + 10 + to);
  const rows = [];
  for (const m of part.matchAll(ROW)) {
    rows.push({
      type: m[2].trim(),
      avg: money(m[3]),
      low: money(m[4]),
      high: money(m[5]),
      unit: m[6] === "per head" ? "head" : "kg",
      listings: Number(m[7]),
      animals: Number(m[8]),
    });
  }
  return rows;
}

const SHOWN = ["Cows", "Cows with Calves", "Pregnant Cows", "Heifers", "Oxen", "Bulls", "Calves"];

// Pulls the cow price (and a few other cattle types) out of the page text.
export function parsePrices(text) {
  const rows = parseRows(text);
  const head = (t) => rows.find((r) => r.type === t && r.unit === "head");
  const kg = (t) => rows.find((r) => r.type === t && r.unit === "kg");
  const cow = head("Cows");
  if (!cow || !(cow.avg > 1000 && cow.avg < 200000)) return null;
  const round = (n) => (Number.isFinite(n) ? Math.round(n) : null);
  return {
    cowPerHead: round(cow.avg),
    cowRange: cow.low < cow.high ? [round(cow.low), round(cow.high)] : null,
    cowListings: cow.listings,
    calfPerHead: round(head("Calves")?.avg),
    cowPerKg: kg("Cows") ? Math.round(kg("Cows").avg * 100) / 100 : null,
    calfPerKg: kg("Calves") ? Math.round(kg("Calves").avg * 100) / 100 : null,
    types: SHOWN.map((t) => head(t)).filter(Boolean).map((r) => ({ type: r.type, avg: round(r.avg), low: round(r.low), high: round(r.high) })),
    asOf: parseDate(text),
  };
}

export async function fetchLivePrices(fetchImpl = fetch, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetchImpl(SOURCE_URL, {
      signal: ctrl.signal,
      headers: { "User-Agent": "MyLobola/1.0 (cattle price check)", Accept: "text/html" },
    });
    if (!r.ok) throw new Error(`status ${r.status}`);
    const text = htmlToText(await r.text());
    const parsed = parsePrices(text);
    if (!parsed) throw new Error("could not read prices from page");
    return parsed;
  } finally {
    clearTimeout(t);
  }
}
