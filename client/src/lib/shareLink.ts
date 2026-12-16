import { type Answers, clampCowValue, defaultAnswers } from "./calc.ts";
import { CULTURES } from "./content.ts";

const ED = ["none", "matric", "diploma", "degree", "postgrad", "skip"] as const;
const WK = ["studying", "not-working", "employed", "professional", "business", "skip"] as const;
const CH = ["none", "one", "two-plus", "skip"] as const;
const FM = ["ordinary", "well-known", "royal", "skip"] as const;

const pick = <T extends string>(list: readonly T[], v: string | null, d: T): T => (v && (list as readonly string[]).includes(v) ? (v as T) : d);

export function encodeAnswers(a: Answers): string {
  const p = new URLSearchParams({
    c: a.culture || "mixed",
    e: a.education,
    w: a.work,
    k: a.children,
    f: a.family,
    v: a.virgin === "yes" ? "1" : "0",
    m: a.mothersCow ? "1" : "0",
    p: String(a.cowValue),
  });
  return p.toString();
}

export function decodeAnswers(query: string): Answers | null {
  const p = new URLSearchParams(query);
  if (!p.has("c") || !p.has("p")) return null;
  const culture = CULTURES.some((c) => c.id === p.get("c")) ? (p.get("c") as string) : "mixed";
  return {
    ...defaultAnswers,
    culture,
    education: pick(ED, p.get("e"), "skip"),
    work: pick(WK, p.get("w"), "skip"),
    children: pick(CH, p.get("k"), "skip"),
    family: pick(FM, p.get("f"), "skip"),
    virgin: p.get("v") === "1" ? "yes" : "skip",
    mothersCow: p.get("m") !== "0",
    cowValue: clampCowValue(Number(p.get("p"))),
  };
}

export function estimateLink(a: Answers): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}/#estimate?${encodeAnswers(a)}`;
}

export function sharedFromHash(): Answers | null {
  if (typeof window === "undefined") return null;
  const h = window.location.hash.replace(/^#\/?/, "");
  const [page, query] = h.split("?");
  if (page !== "estimate" || !query) return null;
  return decodeAnswers(query);
}
