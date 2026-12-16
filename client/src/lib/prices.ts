import { useEffect, useState } from "react";

export type PriceType = { type: string; avg: number; low: number; high: number };
export type Prices = {
  cowPerHead: number;
  cowRange: [number, number] | null;
  calfPerHead?: number | null;
  types: PriceType[];
  asOf: string | null;
  live: boolean;
  source: string;
  sourceUrl: string;
};

// Same figures the server falls back to (Digikraal, 16 Dec 2026).
export const FALLBACK_PRICES: Prices = {
  cowPerHead: 14463,
  cowRange: [5600, 20000],
  calfPerHead: 4550,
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
  live: false,
  source: "Digikraal market prices",
  sourceUrl: "https://www.digikraal.co.za/market-prices",
};

const KEY = "mylobola.prices.v1";
let inflight: Promise<Prices> | null = null;

function load(): Promise<Prices> {
  if (!inflight) {
    inflight = fetch("/api/cattle-prices")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Prices) => {
        if (!(d?.cowPerHead > 0)) throw new Error("bad data");
        const merged = { ...FALLBACK_PRICES, ...d, types: d.types?.length ? d.types : FALLBACK_PRICES.types };
        try {
          sessionStorage.setItem(KEY, JSON.stringify(merged));
        } catch {
          /* ignore */
        }
        return merged;
      })
      .catch(() => FALLBACK_PRICES);
  }
  return inflight;
}

export function usePrices(): Prices {
  const [prices, setPrices] = useState<Prices>(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      /* ignore */
    }
    return FALLBACK_PRICES;
  });
  useEffect(() => {
    let alive = true;
    load().then((p) => alive && setPrices(p));
    return () => {
      alive = false;
    };
  }, []);
  return prices;
}

export function niceDate(iso: string | null): string {
  if (!iso) return "recently";
  const d = new Date(iso + "T12:00:00Z");
  return d.toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" });
}
