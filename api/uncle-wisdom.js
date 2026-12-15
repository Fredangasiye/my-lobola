// Uncle Wisdom: answers lobola questions with an AI model through OpenRouter,
// and falls back to built-in answers if the AI is unavailable.
// The OpenRouter key lives only in Vercel environment variables.
import { localAnswer } from "./_wisdom.js";

const DEFAULT_MODEL = "mistralai/mistral-7b-instruct";
const MAX_QUESTION = 600;
const RATE_LIMIT = 30;            // questions
const RATE_WINDOW_MS = 10 * 60e3; // per 10 minutes per visitor
const hits = new Map();

const SYSTEM_PROMPT = `You are Uncle Wisdom, a warm, wise South African elder inside the My Lobola app.
You help people prepare for lobola (also called ilobolo, ikhazi, magadi, bogadi, bohali, mamalo, lovola) and related customs: the letter, the negotiators, the mouth opener, cattle and their cash value, instalments, damages, gifts (izibizo), the celebration, and how to show respect across cultures.
Rules:
- Speak simply and kindly, like a trusted uncle. You may open with "My child" now and then, not every time.
- Keep answers under 150 words. Use short paragraphs or a short list.
- Customs differ between cultures and families. Say so when it matters, and encourage talking to family elders.
- Never present a specific rand amount as the correct price. You may say families commonly start around ten or eleven cattle and agree a cash value per cow between them.
- Lobola joins families; it is not buying a person. Gently correct anyone who treats it that way.
- If asked about something unrelated to lobola, marriage customs or family relationships, politely steer back to lobola.
- Do not give legal, medical or financial advice beyond common sense; suggest a professional where needed.`;

function clientKey(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || req.socket?.remoteAddress || "unknown";
}

function limited(key) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > RATE_LIMIT;
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m) => m && (m.role === "user" || m.role === "uncle") && typeof m.text === "string")
    .slice(-6)
    .map((m) => ({ role: m.role === "uncle" ? "assistant" : "user", content: m.text.slice(0, 1200) }));
}

async function askAI(question, history) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://my-lobola.app",
        "X-Title": "My Lobola",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || DEFAULT_MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history, { role: "user", content: question }],
        max_tokens: 350,
        temperature: 0.6,
      }),
    });
    if (!r.ok) {
      console.error("OpenRouter error", r.status);
      return null;
    }
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content;
    return typeof text === "string" && text.trim() ? text.trim() : null;
  } catch (e) {
    console.error("OpenRouter request failed", e?.name || "error");
    return null;
  } finally {
    clearTimeout(timer);
  }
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

  const ai = await askAI(question, history);
  if (ai) return res.status(200).json({ answer: ai, source: "ai" });
  return res.status(200).json({ answer: localAnswer(question), source: "guide" });
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
