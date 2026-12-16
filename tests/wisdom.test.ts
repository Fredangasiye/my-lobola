import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-ignore plain JS module
import { localAnswer } from "../api/_wisdom.js";
// @ts-ignore plain JS module
import handler from "../api/uncle-wisdom.js";

test("local answers match topics", () => {
  assert.match(localAnswer("How do we start lobola negotiations?"), /letter/);
  assert.match(localAnswer("Can we pay lobola in instalments?"), /rarely paid all at once/);
  assert.match(localAnswer("Who should be in my negotiating team?"), /abakhongi/);
  assert.match(localAnswer("What gifts do we bring after lobola?"), /izibizo/);
  assert.match(localAnswer("I'm not African. How should I approach lobola?"), /humility/);
  assert.match(localAnswer("which cattle is best"), /joining two families/); // "hi" inside "which" must not greet
});

function fakeRes() {
  const r: any = { headers: {}, code: 0, body: null };
  r.setHeader = (k: string, v: string) => (r.headers[k] = v);
  r.status = (c: number) => ((r.code = c), r);
  r.json = (b: unknown) => ((r.body = b), r);
  return r;
}

test("handler falls back to built-in answers without an AI key", async () => {
  delete process.env.OPENROUTER_API_KEY;
  const res = fakeRes();
  await handler({ method: "POST", body: { question: "Can we pay in instalments?" }, headers: {} }, res);
  assert.equal(res.code, 200);
  assert.equal(res.body.source, "guide");
});

test("handler rejects empty questions and other methods", async () => {
  const res = fakeRes();
  await handler({ method: "POST", body: { question: "  " }, headers: {} }, res);
  assert.equal(res.code, 400);
  const res2 = fakeRes();
  await handler({ method: "DELETE", headers: {} }, res2);
  assert.equal(res2.code, 405);
});

test("handler uses the first AI service that works, then caches", async () => {
  const realFetch = globalThis.fetch;
  const calls: string[] = [];
  process.env.GROQ_API_KEY = "test-groq";
  process.env.GEMINI_API_KEY = "test-gemini";
  globalThis.fetch = (async (url: string) => {
    calls.push(String(url));
    if (String(url).includes("groq")) return new Response("busy", { status: 429 });
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "Gemini says hello" }] } }] }), { status: 200 });
  }) as typeof fetch;
  try {
    const res = fakeRes();
    await handler({ method: "POST", body: { question: "What is a mouth opener for?" }, headers: { "x-forwarded-for": "1.1.1.1" } }, res);
    assert.equal(res.body.source, "ai");
    assert.equal(res.body.answer, "Gemini says hello");
    assert.equal(calls.length, 2);
    const res2 = fakeRes();
    await handler({ method: "POST", body: { question: "what is a MOUTH opener for" }, headers: { "x-forwarded-for": "1.1.1.1" } }, res2);
    assert.equal(res2.body.answer, "Gemini says hello");
    assert.equal(calls.length, 2, "second ask comes from the cache");
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.GROQ_API_KEY;
    delete process.env.GEMINI_API_KEY;
  }
});

test("Groq moves to the next model when one is retired", async () => {
  const realFetch = globalThis.fetch;
  const models: string[] = [];
  process.env.GROQ_API_KEY = "test-groq";
  globalThis.fetch = (async (_url: string, init: any) => {
    const body = JSON.parse(init.body);
    models.push(body.model);
    if (body.model === "openai/gpt-oss-120b")
      return new Response(JSON.stringify({ error: { message: "model not found" } }), { status: 404 });
    return new Response(JSON.stringify({ choices: [{ message: { content: "Groq answer" } }] }), { status: 200 });
  }) as typeof fetch;
  try {
    const res = fakeRes();
    await handler({ method: "POST", body: { question: "Which customs do mixed couples follow?" }, headers: { "x-forwarded-for": "2.2.2.2" } }, res);
    assert.equal(res.body.answer, "Groq answer");
    assert.deepEqual(models, ["openai/gpt-oss-120b", "llama-3.3-70b-versatile"]);
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.GROQ_API_KEY;
  }
});

test("built-in answers cover inflated lobola and alternatives", async () => {
  const { localAnswer } = await import("../api/_wisdom.js");
  assert.match(localAnswer("Her family is being greedy and asking too much"), /limit|instalments/);
  assert.match(localAnswer("Can the groom pay for the wedding instead of lobola?"), /wedding/);
});
