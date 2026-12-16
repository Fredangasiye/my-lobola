import { useEffect, useRef, useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import { SUGGESTED_QUESTIONS } from "../lib/content";

type Msg = { role: "user" | "uncle"; text: string };

const STORE = "mylobola.chat.v2";
const GREETING: Msg = {
  role: "uncle",
  text: "Sawubona, my child. I am Uncle Wisdom. Ask me anything about lobola: the letter, the negotiators, the cattle, the gifts, or how to handle the day with respect.",
};

const OFFLINE_ANSWER =
  "My child, I could not reach you just now. Please check your connection and ask again. Until then, remember: let your elders lead, listen more than you speak, and be honest about what you can afford.";

function load(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORE);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return [GREETING];
}

export default function Uncle({ seed, onSeedUsed }: { seed: string | null; onSeedUsed: () => void }) {
  const [messages, setMessages] = useState<Msg[]>(load);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const seededRef = useRef(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  useEffect(() => {
    if (seed && !seededRef.current) {
      seededRef.current = true;
      onSeedUsed();
      ask(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  async function ask(raw: string) {
    const question = raw.trim().slice(0, 600);
    if (!question || busy) return;
    const history = messages.filter((m) => m !== GREETING).slice(-6);
    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setBusy(true);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 25000);
      const res = await fetch("/api/uncle-wisdom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      const answer = typeof data?.answer === "string" && data.answer.trim() ? data.answer.trim() : data?.error || OFFLINE_ANSWER;
      setMessages((m) => [...m, { role: "uncle", text: answer }]);
    } catch {
      setMessages((m) => [...m, { role: "uncle", text: OFFLINE_ANSWER }]);
    } finally {
      setBusy(false);
    }
  }

  const reset = () => {
    setMessages([GREETING]);
    setInput("");
  };

  const onlyGreeting = messages.length === 1;

  return (
    <div className="flex flex-col min-h-[calc(100dvh-14rem)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-b from-sun-300 to-sun-500 grid place-items-center text-2xl shadow-glow" aria-hidden="true">
            👴🏿
          </div>
          <div>
            <h1 className="font-display font-extrabold text-xl leading-tight">Uncle Wisdom</h1>
            <p className="text-xs text-stone-500 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Online · an AI guide to lobola customs</p>
          </div>
        </div>
        {!onlyGreeting && (
          <button onClick={reset} className="text-sm text-stone-500 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-stone-100">
            <RotateCcw className="w-4 h-4" /> New chat
          </button>
        )}
      </div>

      <div className="flex-1 mt-4 space-y-3" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`flex motion-safe:animate-bubble ${m.role === "user" ? "justify-end origin-bottom-right" : "justify-start origin-bottom-left"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-gradient-to-b from-forest-600 to-forest-800 text-white rounded-[22px] rounded-br-md shadow-soft"
                  : "bg-white ring-1 ring-forest-950/5 shadow-soft rounded-[22px] rounded-bl-md"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {busy && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone-200 shadow-sm rounded-2xl rounded-bl-md px-4 py-3 text-stone-500 text-sm flex items-center gap-2">
              <span className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce" />
              </span>
              Uncle is thinking
            </div>
          </div>
        )}
        {onlyGreeting && !busy && (
          <div className="pt-1 flex flex-col gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => ask(q)}
                className="press self-start text-left rounded-full bg-white ring-1 ring-forest-700/25 shadow-soft px-4 py-2 text-sm font-medium text-forest-900 hover:bg-forest-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="sticky bottom-[calc(5.75rem+env(safe-area-inset-bottom))] sm:bottom-4 mt-4"
      >
        <div className="flex items-end gap-2 glass rounded-[24px] shadow-lift p-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(input);
              }
            }}
            rows={1}
            maxLength={600}
            placeholder="Ask Uncle a question..."
            className="flex-1 resize-none bg-transparent px-2 py-2 text-[16px] outline-none max-h-32"
            aria-label="Your question for Uncle Wisdom"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="press shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-b from-sun-300 to-sun-500 text-forest-950 grid place-items-center shadow-glow disabled:opacity-40 disabled:shadow-none"
            aria-label="Send"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[11px] text-stone-500 text-center mt-1.5">
          Uncle Wisdom is AI and can be wrong. Your family elders have the final word.
        </p>
      </form>
    </div>
  );
}
