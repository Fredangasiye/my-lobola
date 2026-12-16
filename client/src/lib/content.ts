export type Culture = {
  id: string;
  name: string;
  term: string;      // what the practice is called
  language: string;
  greeting: string;
};

export const CULTURES: Culture[] = [
  { id: "zulu", name: "Zulu", term: "ilobolo", language: "isiZulu", greeting: "Sawubona" },
  { id: "xhosa", name: "Xhosa", term: "lobola (ikhazi)", language: "isiXhosa", greeting: "Molweni" },
  { id: "pedi", name: "Pedi", term: "magadi", language: "Sepedi", greeting: "Dumelang" },
  { id: "tswana", name: "Tswana", term: "bogadi", language: "Setswana", greeting: "Dumelang" },
  { id: "sotho", name: "Sotho", term: "bohali (mahadi)", language: "Sesotho", greeting: "Lumelang" },
  { id: "venda", name: "Venda", term: "mamalo", language: "Tshivenḓa", greeting: "Ndaa / Aa" },
  { id: "tsonga", name: "Tsonga", term: "lovola", language: "Xitsonga", greeting: "Avuxeni" },
  { id: "ndebele", name: "Ndebele", term: "lobola", language: "isiNdebele", greeting: "Lotjhani" },
  { id: "swati", name: "Swati", term: "lobola (emalobolo)", language: "siSwati", greeting: "Sanibonani" },
  { id: "mixed", name: "Mixed or other", term: "lobola", language: "your families' languages", greeting: "Hello" },
];

export const cultureById = (id: string) => CULTURES.find((c) => c.id === id);

export type Option<T extends string> = { value: T; label: string; hint?: string };

export const EDUCATION_OPTIONS: Option<"none" | "matric" | "diploma" | "degree" | "postgrad" | "skip">[] = [
  { value: "none", label: "No matric" },
  { value: "matric", label: "Matric" },
  { value: "diploma", label: "Diploma or certificate" },
  { value: "degree", label: "Degree" },
  { value: "postgrad", label: "Honours, Master's or PhD" },
  { value: "skip", label: "Prefer not to say" },
];

export const WORK_OPTIONS: Option<"studying" | "not-working" | "employed" | "professional" | "business" | "skip">[] = [
  { value: "studying", label: "Studying" },
  { value: "not-working", label: "Not working right now" },
  { value: "employed", label: "Employed" },
  { value: "professional", label: "Professional", hint: "Doctor, lawyer, engineer, manager" },
  { value: "business", label: "Runs her own business" },
  { value: "skip", label: "Prefer not to say" },
];

export const CHILDREN_OPTIONS: Option<"none" | "one" | "two-plus" | "skip">[] = [
  { value: "none", label: "No children" },
  { value: "one", label: "One child" },
  { value: "two-plus", label: "Two or more" },
  { value: "skip", label: "Prefer not to say" },
];

export const FAMILY_OPTIONS: Option<"ordinary" | "well-known" | "royal" | "skip">[] = [
  { value: "ordinary", label: "Ordinary family" },
  { value: "well-known", label: "Well-known in the community" },
  { value: "royal", label: "Royal or traditional leadership" },
  { value: "skip", label: "Prefer not to say" },
];

export const COW_VALUE_PRESETS = [4000, 5000, 6000, 8000, 10000, 15000];

export const STAGES = [
  {
    title: "The letter",
    text: "The groom's family sends a letter to the bride's family asking for a date to meet. It introduces the family and states their intention with respect.",
  },
  {
    title: "Choosing the negotiators",
    text: "The groom does not negotiate for himself. Uncles or respected elders (in isiZulu, abakhongi) speak for his family. The bride's family chooses its own team.",
  },
  {
    title: "Opening the mouth",
    text: "Talks only begin once the visitors offer a small gift to 'open the mouth' (ivulamlomo in isiZulu). It can be cash, brandy or traditional beer.",
  },
  {
    title: "The negotiation",
    text: "The families agree how many cattle, and what cash value each cow carries. Expect it to take time. Patience and humour help more than haggling.",
  },
  {
    title: "Paying in parts",
    text: "Lobola is rarely paid in one go. A deposit is common, and the groom's family returns to complete the rest on an agreed date.",
  },
  {
    title: "Gifts and celebration",
    text: "Once it is settled, the groom's family brings the agreed gifts for the bride's family (izibizo), and the families celebrate their new bond.",
  },
];

export const TIPS = [
  "Talk to your partner first about what both families expect, so there are no surprises on the day.",
  "Let your elders lead. Listen more than you speak.",
  "Be honest about what you can afford. A fair amount paid in full is better than a big promise.",
  "Ask early what value per cow the bride's family uses. There is no fixed national rate.",
  "Budget for more than the lobola: the mouth opener, gifts, transport and food for your delegation.",
  "Keep records of what was agreed and paid, and who received it.",
];

export const BUDGET_EXTRAS = [
  { item: "Mouth opener (ivulamlomo)", note: "Small gift or cash to start the talks" },
  { item: "Gifts for the bride's family (izibizo)", note: "Often blankets, clothing or items the family lists" },
  { item: "Transport and food for your delegation", note: "Your uncles and elders travel and eat on the day" },
  { item: "Celebration costs", note: "Depends on what the families agree" },
];

export const NON_AFRICAN_GUIDANCE = [
  "Approach with humility. Lobola is a bridge between families, not a purchase.",
  "Ask someone who knows the culture to guide you, or to speak for your family.",
  "Learn the greeting in her family's language. It is noticed and appreciated.",
  "Expect the extended family to be involved. That is the point.",
  "Ask your partner which customs her family keeps, rather than assuming.",
];

export const SUGGESTED_QUESTIONS = [
  "How do we start lobola negotiations?",
  "What should the lobola letter say?",
  "Can we pay lobola in instalments?",
  "Who should be in my negotiating team?",
  "What gifts do we bring after lobola?",
  "I'm not African. How should I approach lobola?",
  "Her family is asking too much. What can we do?",
  "Can the groom pay for the wedding instead of full lobola?",
];
