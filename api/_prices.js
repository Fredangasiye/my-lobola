// Live cattle prices for the estimate. Reads the public market-prices page on
// Digikraal (a South African livestock marketplace), which shows average asking
// prices from its current listings. If the page can't be read or parsed, the
// last checked figures below are used and labelled as such.

export const SOURCE_NAME = "Digikraal market prices";
export const SOURCE_URL = "https://www.digikraal.co.za/market-prices";

// Last checked by hand: Digikraal, updated 15 Dec 2026.
export const FALLBACK = {
  cowPerHead: 14355,
  cowRange: [5600, 20000],
  calfPerHead: 4550,
  cowPerKg: 44.16,
  calfPerKg: 41.48,
  asOf: "2026-12-15",
};

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

export function htmlToText(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/[ \t\r]+/g, " ")
    .replace(/\n\s*/g, "\n")
    .replace(/\n+/g, "\n")
    .trim();
}

function money(s) {
  const n = Number(String(s).replace(/[\s,]/g, ""));
  return Number.isFinite(n) ? n : NaN;
}

// First "R 12,345.67" style amount after `label` within `text`, limited to `span` chars.
function amountAfter(text, label, span = 160) {
  const i = text.search(label);
  if (i < 0) return NaN;
  const m = text.slice(i, i + span).match(/R\s?([\d][\d\s,]*(?:\.\d+)?)/);
  return m ? money(m[1]) : NaN;
}

function rangeAfter(text, label, span = 260) {
  const i = text.search(label);
  if (i < 0) return null;
  const m = text.slice(i, i + span).match(/R\s?([\d][\d\s,]*(?:\.\d+)?)\s*[-–]\s*R\s?([\d][\d\s,]*(?:\.\d+)?)/);
  return m ? [money(m[1]), money(m[2])] : null;
}

export function parseDate(text) {
  const m = text.match(/(?:Last updated|Updated)[:\s]*(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/i);
  if (!m) return null;
  const month = MONTHS[m[2].toLowerCase()];
  if (month === undefined) return null;
  const d = new Date(Date.UTC(Number(m[3]), month, Number(m[1])));
  return d.toISOString().slice(0, 10);
}

// Pulls the "per head" and "per kg" averages for cows and calves out of the page text.
export function parsePrices(text) {
  const headAt = text.search(/per head/i);
  const kgAt = text.search(/per kg/i);
  if (headAt < 0) return null;
  // Use the part of the page that belongs to each heading.
  const headPart = kgAt > headAt ? text.slice(headAt, kgAt) : text.slice(headAt);
  const kgPart = kgAt >= 0 ? (headAt > kgAt ? text.slice(kgAt, headAt) : text.slice(kgAt)) : "";

  const cowPerHead = amountAfter(headPart, /\bCows\b/);
  if (!(cowPerHead > 1000 && cowPerHead < 200000)) return null;
  const range = rangeAfter(headPart, /\bCows\b/);
  const calfPerHead = amountAfter(headPart, /\bCalves\b/);
  const cowPerKg = kgPart ? amountAfter(kgPart, /\bCows\b/) : NaN;
  const calfPerKg = kgPart ? amountAfter(kgPart, /\bCalves\b/) : NaN;
  const ok = (n, lo, hi) => (n > lo && n < hi ? Math.round(n * 100) / 100 : null);
  return {
    cowPerHead: Math.round(cowPerHead),
    cowRange: range && range[0] < range[1] ? range.map(Math.round) : null,
    calfPerHead: ok(calfPerHead, 300, 100000) && Math.round(calfPerHead),
    cowPerKg: ok(cowPerKg, 5, 500),
    calfPerKg: ok(calfPerKg, 5, 500),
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
