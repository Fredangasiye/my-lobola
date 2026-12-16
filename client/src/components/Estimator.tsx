import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Link2, MessageCircle, RotateCcw, Share2, TrendingUp } from "lucide-react";
import { Button, Card, Choice } from "./ui";
import { Answers, defaultAnswers, estimate, rand, clampCowValue } from "../lib/calc";
import {
  BUDGET_EXTRAS,
  CHILDREN_OPTIONS,
  COW_VALUE_PRESETS,
  CULTURES,
  EDUCATION_OPTIONS,
  FAMILY_OPTIONS,
  TIPS,
  WORK_OPTIONS,
  cultureById,
} from "../lib/content";
import { shareText, whatsappLink } from "../lib/share";
import { estimateLink, sharedFromHash } from "../lib/shareLink";
import { niceDate, usePrices } from "../lib/prices";

const STORE = "mylobola.answers.v2";
const STEPS = ["Culture", "Education", "Work", "Family", "Traditions", "Cow value"] as const;

function load(): { answers: Answers; done: boolean } {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { answers: { ...defaultAnswers, ...parsed.answers }, done: !!parsed.done };
    }
  } catch {
    /* ignore */
  }
  return { answers: defaultAnswers, done: false };
}

export default function Estimator({ onAskUncle }: { onAskUncle: (q?: string) => void }) {
  const shared = useMemo(sharedFromHash, []);
  const initial = useMemo(load, []);
  const [answers, setAnswers] = useState<Answers>(shared ?? initial.answers);
  const [step, setStep] = useState(shared || initial.done ? STEPS.length : 0);
  const [fromLink, setFromLink] = useState(!!shared);

  useEffect(() => {
    // Tidy the address bar once a shared estimate has been opened.
    if (shared) {
      history.replaceState(null, "", "#estimate");
      window.scrollTo({ top: 0 });
    }
  }, [shared]);

  useEffect(() => {
    if (fromLink) return; // don't overwrite their own saved answers with someone else's
    try {
      localStorage.setItem(STORE, JSON.stringify({ answers, done: step >= STEPS.length }));
    } catch {
      /* private mode */
    }
  }, [answers, step, fromLink]);

  const set = <K extends keyof Answers>(key: K, value: Answers[K], advance = false) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    if (advance) setTimeout(() => next(), 180);
  };
  const next = () => {
    setStep((s) => Math.min(STEPS.length, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => setStep((s) => Math.max(0, s - 1));
  const restart = () => {
    setFromLink(false);
    setAnswers(defaultAnswers);
    setStep(0);
  };

  if (step >= STEPS.length) {
    return (
      <Results
        answers={answers}
        setAnswers={setAnswers}
        fromLink={fromLink}
        onEdit={() => {
          setFromLink(false);
          setStep(0);
        }}
        onRestart={restart}
        onAskUncle={onAskUncle}
      />
    );
  }

  const canContinue = step !== 0 || !!answers.culture;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between text-sm text-stone-500">
          <span>
            Step {step + 1} of {STEPS.length}
          </span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-stone-200 overflow-hidden" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={STEPS.length}>
          <div className="h-full bg-forest-700 transition-all" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      <Card>
        {step === 0 && (
          <>
            <h1 className="text-xl font-bold">What is the bride's family's culture?</h1>
            <p className="text-sm text-stone-600 mt-1">Lobola is guided by the customs of the bride's family.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {CULTURES.map((c) => (
                <Choice key={c.id} selected={answers.culture === c.id} onClick={() => set("culture", c.id, true)} label={c.name} hint={c.term} />
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="text-xl font-bold">Her highest education</h1>
            <p className="text-sm text-stone-600 mt-1">Many families today recognise what she has achieved.</p>
            <div className="mt-4 space-y-2">
              {EDUCATION_OPTIONS.map((o) => (
                <Choice key={o.value} selected={answers.education === o.value} onClick={() => set("education", o.value, true)} label={o.label} hint={o.hint} />
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-xl font-bold">What does she do?</h1>
            <div className="mt-4 space-y-2">
              {WORK_OPTIONS.map((o) => (
                <Choice key={o.value} selected={answers.work === o.value} onClick={() => set("work", o.value, true)} label={o.label} hint={o.hint} />
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="text-xl font-bold">About her family</h1>
            <p className="text-sm text-stone-600 mt-1">Both questions are optional.</p>
            <h2 className="mt-4 font-semibold text-sm text-stone-700">Her family's standing</h2>
            <div className="mt-2 space-y-2">
              {FAMILY_OPTIONS.map((o) => (
                <Choice key={o.value} selected={answers.family === o.value} onClick={() => set("family", o.value)} label={o.label} />
              ))}
            </div>
            <h2 className="mt-5 font-semibold text-sm text-stone-700">Does she already have children?</h2>
            <p className="text-xs text-stone-500 mt-0.5">Some families adjust the count. Damages for a child are often handled separately.</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {CHILDREN_OPTIONS.map((o) => (
                <Choice key={o.value} selected={answers.children === o.value} onClick={() => set("children", o.value)} label={o.label} />
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h1 className="text-xl font-bold">Traditional extras</h1>
            <p className="text-sm text-stone-600 mt-1">Only include what your families observe.</p>
            <div className="mt-4 space-y-2">
              <Choice
                selected={answers.mothersCow}
                onClick={() => set("mothersCow", !answers.mothersCow)}
                label="Include a cow for her mother"
                hint="Many families add one cow to honour the bride's mother."
              />
              <Choice
                selected={answers.virgin === "yes"}
                onClick={() => set("virgin", answers.virgin === "yes" ? "skip" : "yes")}
                label="Add a cow for traditional purity"
                hint="Some families add one if the bride is a virgin. Leave it off if it does not apply or you prefer not to say."
              />
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <h1 className="text-xl font-bold">Value per cow</h1>
            <p className="text-sm text-stone-600 mt-1">
              Families agree a cash value for each cow. There is no fixed rate, so ask what the bride's family uses.
              You can change this later.
            </p>
            <CowValuePicker value={answers.cowValue} onChange={(v) => set("cowValue", v)} />
          </>
        )}
      </Card>

      <div className="flex gap-3">
        {step > 0 && (
          <Button variant="secondary" onClick={back} className="flex-1">
            <ArrowLeft className="w-5 h-5" /> Back
          </Button>
        )}
        <Button onClick={next} disabled={!canContinue} className="flex-[2]">
          {step === STEPS.length - 1 ? (
            <>
              <Check className="w-5 h-5" /> See my estimate
            </>
          ) : (
            <>
              {(step === 1 && answers.education === "skip") || (step === 2 && answers.work === "skip") ? "Skip" : "Next"}{" "}
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

function CowValuePicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const prices = usePrices();
  const market = clampCowValue(prices.cowPerHead);
  return (
    <div className="mt-4">
      <button
        onClick={() => onChange(market)}
        className={`w-full mb-4 flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left ${
          value === market ? "border-forest-700 bg-forest-50" : "border-ochre-200 bg-ochre-50"
        }`}
      >
        <TrendingUp className="w-5 h-5 text-forest-700 shrink-0" />
        <span className="flex-1 text-sm">
          <span className="font-semibold">Market price today: {rand(prices.cowPerHead)} a cow</span>
          <span className="block text-xs text-stone-500">
            Average asking price, {prices.source}, {niceDate(prices.asOf)}
          </span>
        </span>
        <span className="text-xs font-semibold text-forest-700">{value === market ? "Using" : "Use"}</span>
      </button>
      <div className="text-center">
        <div className="text-3xl font-extrabold text-forest-800">{rand(value)}</div>
        <div className="text-xs text-stone-500">per cow</div>
      </div>
      <input
        type="range"
        min={1000}
        max={20000}
        step={500}
        value={Math.min(value, 20000)}
        onChange={(e) => onChange(clampCowValue(Number(e.target.value)))}
        className="w-full mt-4 accent-forest-700 h-8"
        aria-label="Value per cow in rand"
      />
      <div className="mt-2 flex flex-wrap gap-2 justify-center">
        {COW_VALUE_PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`px-3 py-1.5 rounded-full text-sm border ${
              p === value ? "bg-forest-700 text-white border-forest-700" : "bg-white border-stone-300 text-stone-700"
            }`}
          >
            {rand(p)}
          </button>
        ))}
      </div>
    </div>
  );
}

function Results({
  answers,
  setAnswers,
  fromLink,
  onEdit,
  onRestart,
  onAskUncle,
}: {
  answers: Answers;
  setAnswers: (fn: (a: Answers) => Answers) => void;
  fromLink: boolean;
  onEdit: () => void;
  onRestart: () => void;
  onAskUncle: (q?: string) => void;
}) {
  const e = estimate(answers);
  const culture = cultureById(answers.culture);
  const [copied, setCopied] = useState<"" | "text" | "link">("");
  const prices = usePrices();
  const link = estimateLink(answers);
  const marketTotal = e.cows * prices.cowPerHead;

  const shareMsg =
    `🐄 My Lobola estimate${culture && culture.id !== "mixed" ? ` (${culture.name} family)` : ""}: ` +
    `${e.cows} cattle (talks between ${e.lowCows} and ${e.highCows}), about ${rand(e.low)} to ${rand(e.high)} at ${rand(e.cowValue)} a cow. ` +
    `See the full breakdown: ${link}`;

  const flash = (kind: "text" | "link") => {
    setCopied(kind);
    setTimeout(() => setCopied(""), 2500);
  };
  const onShare = async () => {
    const r = await shareText(shareMsg, "My Lobola estimate");
    if (r === "copied") flash("text");
  };
  const onCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      flash("link");
    } catch {
      window.prompt("Copy this link", link);
    }
  };

  const shown = Math.min(e.cows, 30);

  return (
    <div className="space-y-4">
      {fromLink && (
        <Card className="bg-ochre-50 border-ochre-200 !p-4">
          <p className="text-[15px]">
            <strong>Someone shared this estimate with you.</strong> Change the answers to make it your own.
          </p>
          <Button onClick={onRestart} className="mt-3 w-full">
            Work out my own
          </Button>
        </Card>
      )}
      <Card className="text-center bg-gradient-to-b from-white to-forest-50">
        <p className="text-sm font-semibold text-forest-700 uppercase tracking-wide">{fromLink ? "Shared estimate" : "Your starting estimate"}</p>
        <div className="mt-2 text-5xl font-extrabold text-forest-800">
          {e.cows} <span className="text-2xl font-bold">cattle</span>
        </div>
        <div className="mt-1 text-stone-600">
          Expect talks between <strong>{e.lowCows}</strong> and <strong>{e.highCows}</strong>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-0.5 text-xl leading-none" aria-hidden="true">
          {Array.from({ length: shown }).map((_, i) => (
            <span key={i}>🐄</span>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-white border border-stone-200 p-4">
          <div className="text-sm text-stone-500">In rand at {rand(e.cowValue)} a cow</div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-1">
            {rand(e.low)} – {rand(e.high)}
          </div>
          <div className="text-sm text-stone-500 mt-1">Middle of the range: {rand(e.mid)}</div>
        </div>
      </Card>

      <Card>
        <h2 className="font-bold">Change the value per cow</h2>
        <CowValuePicker value={answers.cowValue} onChange={(v) => setAnswers((a) => ({ ...a, cowValue: v }))} />
      </Card>

      <MarketCard cows={e.cows} total={marketTotal} />

      <div className="grid grid-cols-2 gap-3">
        <a
          href={whatsappLink(shareMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-[15px] bg-[#25D366] text-white"
        >
          <WhatsAppIcon /> WhatsApp
        </a>
        <Button variant="secondary" onClick={onShare}>
          {copied === "text" ? <Copy className="w-5 h-5" /> : <Share2 className="w-5 h-5" />} {copied === "text" ? "Copied" : "Share"}
        </Button>
        <button onClick={onCopyLink} className="col-span-2 inline-flex items-center justify-center gap-2 text-sm font-medium text-forest-800 py-1">
          <Link2 className="w-4 h-4" /> {copied === "link" ? "Link copied" : "Copy a link to this estimate"}
        </button>
      </div>

      <Card>
        <h2 className="font-bold">How we got there</h2>
        <ul className="mt-3 divide-y divide-stone-100">
          {e.factors.map((f) => (
            <li key={f.label} className="flex justify-between py-2 text-[15px]">
              <span>{f.label}</span>
              <span className={`font-semibold ${f.cows < 0 ? "text-clay" : ""}`}>
                {f.label === "Common starting point" ? `${f.cows} cattle` : `${f.cows > 0 ? "+" : ""}${f.cows}`}
              </span>
            </li>
          ))}
          <li className="flex justify-between pt-2 font-bold">
            <span>Estimate</span>
            <span>{e.cows} cattle</span>
          </li>
        </ul>
        <p className="text-xs text-stone-500 mt-3">
          The range allows one cow less and two more, because talks rarely land exactly on a first number.
        </p>
      </Card>

      {culture && (
        <Card className="bg-ochre-50 border-ochre-100">
          <h2 className="font-bold">{culture.id === "mixed" ? "For your families" : `For a ${culture.name} family`}</h2>
          <p className="text-sm text-stone-700 mt-1">
            {culture.id === "mixed"
              ? "When families come from different cultures, agree early whose customs will guide the talks. Usually it is the bride's family's."
              : `The practice is called ${culture.term}. Greet the elders in ${culture.language}: "${culture.greeting}". It shows respect from the first moment.`}
          </p>
        </Card>
      )}

      <Card>
        <h2 className="font-bold">Before the day</h2>
        <ul className="mt-2 space-y-2">
          {TIPS.map((t) => (
            <li key={t} className="flex gap-2 text-[15px]">
              <Check className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="font-bold">Also budget for</h2>
        <ul className="mt-2 space-y-2">
          {BUDGET_EXTRAS.map((b) => (
            <li key={b.item} className="text-[15px]">
              <span className="font-medium">{b.item}</span>
              <span className="block text-sm text-stone-500">{b.note}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Button
        onClick={() =>
          onAskUncle(
            `We're preparing for lobola with ${
              culture && culture.id !== "mixed" ? `a ${culture.name} family` : "the bride's family"
            } and my estimate is about ${e.cows} cattle at ${rand(e.cowValue)} a cow. How should we approach the negotiation?`
          )
        }
        className="w-full"
      >
        <MessageCircle className="w-5 h-5" /> Ask Uncle Wisdom about this
      </Button>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onEdit} className="flex-1">
          <ArrowLeft className="w-5 h-5" /> Change answers
        </Button>
        <Button variant="ghost" onClick={onRestart} className="flex-1">
          <RotateCcw className="w-5 h-5" /> Start again
        </Button>
      </div>

      <p className="text-xs text-stone-500 text-center px-4">
        This is a starting point for conversation, not a price. Your families decide together, and that is the
        whole point of lobola.
      </p>
    </div>
  );
}

function MarketCard({ cows, total }: { cows: number; total: number }) {
  const prices = usePrices();
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-bold">Live cattle prices</h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Average asking prices on Digikraal listings, {niceDate(prices.asOf)}
            {!prices.live && " (last checked)"}
          </p>
        </div>
        <TrendingUp className="w-6 h-6 text-forest-700 shrink-0" />
      </div>
      <p className="mt-3 text-[15px]">
        Buying {cows} real cattle at today's average of <strong>{rand(prices.cowPerHead)}</strong> a cow would cost about{" "}
        <strong>{rand(total)}</strong>. Most families agree a lower cash value per cow than the market price.
      </p>
      <ul className="mt-3 divide-y divide-stone-100 text-[15px]">
        {prices.types.map((t) => (
          <li key={t.type} className="flex justify-between py-1.5">
            <span>{t.type}</span>
            <span className="font-semibold">{rand(t.avg)}</span>
          </li>
        ))}
      </ul>
      <a href={prices.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-forest-800 underline">
        See today's prices on Digikraal <ExternalLink className="w-3 h-3" />
      </a>
    </Card>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.3-18.1C18.1 1.5 15.1.3 12 .3 5.5.3.3 5.5.3 12c0 2.1.5 4.1 1.6 5.9L.2 23.7l5.9-1.5c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.7-5.2 11.7-11.7 0-3.1-1.2-6.1-3.4-8.2z" />
    </svg>
  );
}
