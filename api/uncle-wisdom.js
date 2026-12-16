// Uncle Wisdom: answers lobola questions with a free AI model (Groq, Gemini or
// OpenRouter, whichever key is set), and falls back to built-in answers if no
// AI is available. Keys live only in Vercel environment variables.
import { localAnswer } from "./_wisdom.js";

const MAX_QUESTION = 600;
const RATE_LIMIT = 20;            // questions
const RATE_WINDOW_MS = 10 * 60e3; // per 10 minutes per visitor
const DAILY_LIMIT = 80;           // questions per visitor per day
const hits = new Map();

const SYSTEM_PROMPT = `You are Uncle Wisdom, a warm, wise South African elder inside the My Lobola app.
You help people prepare for lobola (also called ilobolo, ikhazi, magadi, bogadi, bohali, mamalo, lovola) and related customs: the letter, the negotiators, the mouth opener, cattle and their cash value, instalments, damages, gifts (izibizo), the celebration, and how to show respect across cultures.
Rules:
- Speak simply and kindly, like a trusted uncle. You may open with "My child" now and then, not every time.
- Keep answers under 120 words. Use short paragraphs, or a short numbered list when giving steps.
- Write plain text only: no markdown, no asterisks, no headings, no bold.
- Customs differ between cultures and families. Say so when it matters, and encourage talking to family elders.
- Never present a specific rand amount as the correct price. You may say families commonly start around ten or eleven cattle and agree a cash value per cow between them.
- Lobola joins families; it is not buying a person. Gently correct anyone who treats it that way.
- If someone feels the bride's family is asking too much, be kind to both sides: suggest agreeing a limit as a couple, raising affordability through the negotiators, instalments, and avoiding expensive loans. Never insult the bride's family.
- Alternatives families sometimes agree: instalments, a smaller lobola because the groom pays for the wedding, sharing celebration costs, a token amount with the full count honoured in words, live cattle or cash or a mix. Only if both families agree.
- If asked to put a price on a real, named person, kindly decline: lobola is agreed between families, not set for a person by strangers.
- If asked about something unrelated to lobola, marriage customs or family relationships, politely steer back to lobola.
- Do not give legal, medical or financial advice beyond common sense; suggest a professional where needed.`;

function clientKey(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || req.socket?.remoteAddress || "unknown";
}

function limited(key) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < 24 * 60 * 60e3);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  const recent = list.filter((t) => now - t < RATE_WINDOW_MS).length;
  return recent > RATE_LIMIT || list.length > DAILY_LIMIT;
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m) => m && (m.role === "user" || m.role === "uncle") && typeof m.text === "string")
    .slice(-6)
    .map((m) => ({ role: m.role === "uncle" ? "assistant" : "user", content: m.text.slice(0, 1200) }));
}

// Free AI providers, tried in this order. Each is used only if its key is set
// in Vercel. All three have free plans; Groq needs no card.
const PROVIDERS = [
  {
    name: "groq",
    key: () => process.env.GROQ_API_KEY,
    call: (key, messages, signal) => groq(key, messages, signal),
  },
  {
    name: "gemini",
    key: () => process.env.GEMINI_API_KEY,
    call: (key, messages, signal) => gemini(key, process.env.GEMINI_MODEL || "gemini-flash-lite-latest", messages, signal),
  },
  {
    name: "openrouter",
    key: () => process.env.OPENROUTER_API_KEY,
    call: (key, messages, signal) =>
      openAiStyle("https://openrouter.ai/api/v1/chat/completions", key, process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free", messages, signal, {
        "HTTP-Referer": siteUrl(),
        "X-Title": "My Lobola",
      }),
  },
];

function siteUrl() {
  return process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://my-lobola.vercel.app");
}

class ProviderError extends Error {
  constructor(status, detail) {
    super(`status ${status}${detail ? `: ${detail}` : ""}`);
    this.status = status;
  }
}

async function failure(r) {
  // Error bodies hold a short reason (never our key); keep a little for the logs.
  let detail = "";
  try {
    const body = await r.json();
    detail = String(body?.error?.message || body?.error?.code || "").slice(0, 160);
  } catch {}
  return new ProviderError(r.status, detail);
}

async function openAiStyle(url, key, model, messages, signal, extraHeaders = {}, extraBody = {}) {
  const r = await fetch(url, {
    method: "POST",
    signal,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...extraHeaders },
    body: JSON.stringify({ model, messages, max_tokens: 350, temperature: 0.6, ...extraBody }),
  });
  if (!r.ok) throw await failure(r);
  const data = await r.json();
  return data?.choices?.[0]?.message?.content;
}

// Groq retires models from time to time, so try a short list of its free
// production models and remember the first one that works.
const GROQ_MODELS = ["openai/gpt-oss-120b", "llama-3.3-70b-versatile", "openai/gpt-oss-20b", "llama-3.1-8b-instant"];
let groqWorking = null;
async function groq(key, messages, signal) {
  const list = [...new Set([process.env.GROQ_MODEL, groqWorking, ...GROQ_MODELS].filter(Boolean))];
  let lastError;
  for (const model of list) {
    const extra = model.startsWith("openai/gpt-oss") ? { max_tokens: 900, reasoning_effort: "low", include_reasoning: false } : {};
    try {
      const text = await openAiStyle("https://api.groq.com/openai/v1/chat/completions", key, model, messages, signal, {}, extra);
      groqWorking = model;
      return text;
    } catch (e) {
      lastError = e;
      // Only move on to the next model if this one is missing or refused; stop on key or quota problems.
      if (!(e instanceof ProviderError) || ![400, 404].includes(e.status)) throw e;
      console.error(`Groq model ${model} unavailable:`, e.message);
    }
  }
  throw lastError;
}

async function gemini(key, model, messages, signal) {
  const system = messages.find((m) => m.role === "system")?.content || "";
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents,
      generationConfig: { maxOutputTokens: 400, temperature: 0.6 },
    }),
  });
  if (!r.ok) throw new Error(`status ${r.status}`);
  const data = await r.json();
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("");
}

export function configuredProviders() {
  return PROVIDERS.filter((p) => p.key()).map((p) => p.name);
}

async function askAI(question, history) {
  const messages = [{ role: "system", content: SYSTEM_PROMPT }, ...history, { role: "user", content: question }];
  for (const p of PROVIDERS) {
    const key = p.key();
    if (!key) continue;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const text = await p.call(key, messages, controller.signal);
      if (typeof text === "string" && text.trim()) return { text: cleanAnswer(text), provider: p.name };
    } catch (e) {
      // Never log keys or request bodies.
      console.error(`AI provider ${p.name} failed:`, e?.name === "AbortError" ? "timeout" : e?.message || "error");
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

// Some models think out loud in <think> tags; keep only the answer.
function cleanAnswer(text) {
  return text
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/\*\*(.+?)\*\*/g, "$1") // bold
    .replace(/^#{1,6}\s+/gm, "") // headings
    .replace(/^\s*[*-]\s+/gm, "• ") // bullets
    .replace(/[ \t]+\n/g, "\n")
    .trim()
    .slice(0, 2000);
}

// Same first question asked again gets the saved answer, to save free quota.
const cache = new Map();
const CACHE_MS = 24 * 60 * 60e3;
function cacheKey(question, history) {
  return history.length ? null : question.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  let question = "";
  let history = [];
  if (req.method === "POST") {
    const body = typeof req.body === "string" ? safeJson(req.body) : req.body || {};
    question = body.question;
    history = cleanHistory(body.history);
  } else if (req.method === "GET") {
    question = req.query?.q;
  } else {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  question = typeof question === "string" ? question.trim().slice(0, MAX_QUESTION) : "";
  if (!question) return res.status(400).json({ error: "Please type a question for Uncle Wisdom." });

  if (limited(clientKey(req))) {
    return res.status(429).json({
      answer: "My child, you have asked many questions in a short time. Rest a little and come back in a few minutes.",
      source: "limit",
    });
  }

  const ck = cacheKey(question, history);
  const hit = ck && cache.get(ck);
  if (hit && Date.now() - hit.at < CACHE_MS) return res.status(200).json({ answer: hit.answer, source: "ai" });

  const ai = await askAI(question, history);
  if (ai) {
    if (ck) {
      if (cache.size > 500) cache.clear();
      cache.set(ck, { answer: ai.text, at: Date.now() });
    }
    return res.status(200).json({ answer: ai.text, source: "ai" });
  }
  return res.status(200).json({ answer: localAnswer(question), source: "guide" });
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
