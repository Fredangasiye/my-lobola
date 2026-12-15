// Lobola estimate model.
// Families negotiate a number of cattle and then agree a cash value per cow.
// This model starts from a common starting point of 10 cattle (plus, where the
// families observe it, one for the bride's mother) and moves the count up or
// down for the factors families often raise. It is a conversation starter,
// not a rule.

export type Answers = {
  culture: string;
  education: "none" | "matric" | "diploma" | "degree" | "postgrad" | "skip";
  work: "studying" | "not-working" | "employed" | "professional" | "business" | "skip";
  children: "none" | "one" | "two-plus" | "skip";
  family: "ordinary" | "well-known" | "royal" | "skip";
  virgin: "yes" | "skip";
  mothersCow: boolean;
  cowValue: number;
};

export const BASE_COWS = 10;
export const MIN_COWS = 6;
export const DEFAULT_COW_VALUE = 6000;

export const defaultAnswers: Answers = {
  culture: "",
  education: "skip",
  work: "skip",
  children: "skip",
  family: "skip",
  virgin: "skip",
  mothersCow: true,
  cowValue: DEFAULT_COW_VALUE,
};

const EDUCATION: Record<Answers["education"], number> = {
  none: 0, matric: 0, diploma: 1, degree: 1, postgrad: 2, skip: 0,
};
const WORK: Record<Answers["work"], number> = {
  studying: 0, "not-working": 0, employed: 1, professional: 2, business: 1, skip: 0,
};
const CHILDREN: Record<Answers["children"], number> = {
  none: 0, one: -1, "two-plus": -2, skip: 0,
};
const FAMILY: Record<Answers["family"], number> = {
  ordinary: 0, "well-known": 1, royal: 3, skip: 0,
};

export type Factor = { label: string; cows: number };

export type Estimate = {
  cows: number;        // central estimate, mother's cow included
  lowCows: number;
  highCows: number;
  cowValue: number;
  low: number;         // rand
  mid: number;
  high: number;
  factors: Factor[];
};

export function estimate(a: Answers): Estimate {
  const factors: Factor[] = [{ label: "Common starting point", cows: BASE_COWS }];
  const add = (label: string, cows: number) => { if (cows !== 0) factors.push({ label, cows }); };

  add("Her education", EDUCATION[a.education] ?? 0);
  add("Her work", WORK[a.work] ?? 0);
  add("She already has children", CHILDREN[a.children] ?? 0);
  add("Her family's standing", FAMILY[a.family] ?? 0);
  if (a.virgin === "yes") add("Traditional purity cow", 1);

  let cows = factors.reduce((s, f) => s + f.cows, 0);
  if (cows < MIN_COWS) {
    factors.push({ label: "Minimum most families accept", cows: MIN_COWS - cows });
    cows = MIN_COWS;
  }
  if (a.mothersCow) {
    factors.push({ label: "The mother's cow", cows: 1 });
    cows += 1;
  }

  const value = clampCowValue(a.cowValue);
  const lowCows = Math.max(MIN_COWS, cows - 1);
  const highCows = cows + 2;
  return {
    cows,
    lowCows,
    highCows,
    cowValue: value,
    low: lowCows * value,
    mid: cows * value,
    high: highCows * value,
    factors,
  };
}

export function clampCowValue(v: number): number {
  if (!Number.isFinite(v)) return DEFAULT_COW_VALUE;
  return Math.min(50000, Math.max(1000, Math.round(v / 500) * 500));
}

export function rand(n: number): string {
  // South African style: R66 000
  const digits = String(Math.round(Math.abs(n)));
  return (n < 0 ? "-R" : "R") + digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
