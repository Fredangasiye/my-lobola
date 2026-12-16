// GET /api/cattle-prices: today's average cow price in South Africa, with its
// source and date. Cached at the edge for 6 hours. Falls back to the last
// checked figures if the source can't be read.
import { FALLBACK, SOURCE_NAME, SOURCE_URL, fetchLivePrices } from "./_prices.js";

let memo = null; // { at, data }
const MEMO_MS = 3 * 60 * 60e3;

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Use GET" });
  }
  let data;
  if (memo && Date.now() - memo.at < MEMO_MS) {
    data = memo.data;
  } else {
    try {
      const live = await fetchLivePrices();
      data = { ...FALLBACK, ...stripEmpty(live), live: true };
      memo = { at: Date.now(), data };
    } catch (e) {
      console.log("Cattle prices: using last checked figures:", String(e?.message || e).slice(0, 120));
      data = { ...FALLBACK, live: false };
    }
  }
  res.setHeader("Cache-Control", data.live ? "public, s-maxage=21600, stale-while-revalidate=86400" : "public, s-maxage=600");
  res.status(200).json({ ...data, source: SOURCE_NAME, sourceUrl: SOURCE_URL, note: "Average asking prices on current listings" });
}

function stripEmpty(o) {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== false));
}
