import { ArrowRight, BookOpen, Calculator, MessageCircle, Share2, TrendingUp } from "lucide-react";
import { go } from "../App";
import { useState } from "react";
import { Button, Card, FunCow } from "./ui";
import { SUGGESTED_QUESTIONS } from "../lib/content";
import { shareApp } from "../lib/share";
import { niceDate, usePrices } from "../lib/prices";
import { rand } from "../lib/calc";

const EXPLORE = [
  { id: "fair", emoji: "⚖️", title: "Asking too much?", text: "Signs lobola is being inflated, and how to raise it kindly." },
  { id: "other-ways", emoji: "💍", title: "Other ways to pay", text: "Instalments, the groom paying the wedding, and more." },
  { id: "stories", emoji: "😂", title: "True stories", text: "Funny and disastrous negotiations that made the news." },
  { id: "world", emoji: "🌍", title: "Around the world", text: "Bride price, dowry and mahr: who pays whom." },
];

const MOOS = ["Sawubona!", "Molweni!", "Dumelang!", "Avuxeni!", "Moo-lweni!", "Let's get you ready!"];

export default function Home({ onAskUncle, onOpenLearn }: { onAskUncle: (q?: string) => void; onOpenLearn: (section: string) => void }) {
  const prices = usePrices();
  const [moo, setMoo] = useState(0);
  const [wiggle, setWiggle] = useState(false);
  const tapCow = () => {
    setMoo((m) => (m + 1) % MOOS.length);
    setWiggle(true);
    window.setTimeout(() => setWiggle(false), 600);
  };
  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-gradient-to-br from-forest-800 via-forest-700 to-forest-600 text-white p-6 sm:p-8 shadow-lg overflow-hidden relative">
        <div className="pointer-events-none absolute -right-10 -top-10 w-48 h-48 rounded-full bg-ochre-400/15" />
        <div className="relative flex flex-col-reverse sm:flex-row sm:items-end gap-3 sm:gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-ochre-400 font-semibold text-sm uppercase tracking-wide">Sawubona · Molweni · Dumelang</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold leading-tight">
              Walk into lobola talks prepared and respectful.
            </h1>
          </div>
          <button
            type="button"
            onClick={tapCow}
            aria-label="Say hello to the cow"
            className="relative self-center sm:self-end shrink-0 mt-1 focus:outline-none"
          >
            <span className="absolute inset-x-6 top-6 bottom-0 rounded-full bg-ochre-400/30 blur-sm" />
            <span className="absolute -top-1 left-[88%] z-10 whitespace-nowrap rounded-full rounded-bl-none bg-white text-forest-900 text-sm font-bold px-3 py-1 shadow-md">
              {MOOS[moo]}
            </span>
            <FunCow className={`relative w-44 h-40 sm:w-52 sm:h-48 drop-shadow-xl ${wiggle ? "motion-safe:animate-wiggle" : "motion-safe:animate-bob"}`} />
          </button>
        </div>
        <p className="mt-3 text-white/90 text-[15px] leading-relaxed max-w-md">
          Get a fair starting estimate in cattle and rand, learn how the process works, and ask Uncle Wisdom
          the questions you're shy to ask at home.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <Button onClick={() => go("estimate")} className="bg-ochre-400 text-forest-900 hover:bg-ochre-500 active:bg-ochre-600">
            <Calculator className="w-5 h-5" /> Get my estimate
          </Button>
          <Button onClick={() => onAskUncle()} variant="secondary" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
            <MessageCircle className="w-5 h-5" /> Ask Uncle Wisdom
          </Button>
        </div>
        <p className="mt-4 text-xs text-white/70">Free. No sign-up. Takes about a minute.</p>
      </section>

      <button
        onClick={() => go("estimate")}
        className="w-full text-left flex items-center gap-4 rounded-2xl bg-ochre-50 border border-ochre-200 p-4 shadow-sm"
      >
        <span className="grid place-items-center w-12 h-12 rounded-xl bg-white text-2xl shrink-0" aria-hidden="true">🐄</span>
        <span className="flex-1 min-w-0">
          <span className="block text-xs font-semibold uppercase tracking-wide text-ochre-800">Cow price today</span>
          <span className="block text-2xl font-extrabold text-forest-900">{rand(prices.cowPerHead)}</span>
          <span className="block text-xs text-stone-500 truncate">
            Average asking price, {prices.source}, {niceDate(prices.asOf)}
          </span>
        </span>
        <TrendingUp className="w-6 h-6 text-forest-700 shrink-0" />
      </button>

      <div>
        <h2 className="font-bold text-lg px-1">Explore</h2>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {EXPLORE.map((x) => (
            <button
              key={x.id}
              onClick={() => onOpenLearn(x.id)}
              className="text-left bg-white rounded-2xl border border-stone-200/80 p-3.5 shadow-sm hover:border-forest-700/40 transition"
            >
              <span className="text-2xl" aria-hidden="true">{x.emoji}</span>
              <h3 className="mt-1 font-bold text-[15px] leading-snug">{x.title}</h3>
              <p className="text-xs text-stone-600 mt-1 leading-snug">{x.text}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { Icon: Calculator, title: "Estimate", text: "Answer a few questions and see a cattle count and rand range to start from.", page: "estimate" as const },
          { Icon: MessageCircle, title: "Ask Uncle", text: "A patient, respectful guide for your lobola questions, any time.", page: "uncle" as const },
          { Icon: BookOpen, title: "Learn", text: "The steps, from the letter to the celebration, and what to budget for.", page: "learn" as const },
        ].map(({ Icon, title, text, page }) => (
          <button
            key={title}
            onClick={() => go(page)}
            className="text-left bg-white rounded-2xl border border-stone-200/80 p-4 shadow-sm hover:border-forest-700/40 transition"
          >
            <Icon className="w-6 h-6 text-forest-700" />
            <h2 className="mt-2 font-bold">{title}</h2>
            <p className="text-sm text-stone-600 mt-1">{text}</p>
          </button>
        ))}
      </div>

      <Card>
        <h2 className="font-bold text-lg">People often ask Uncle</h2>
        <div className="mt-3 flex flex-col gap-2">
          {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
            <button
              key={q}
              onClick={() => onAskUncle(q)}
              className="flex items-center justify-between gap-3 text-left rounded-xl bg-forest-50 px-4 py-3 text-[15px] text-forest-900 hover:bg-forest-100"
            >
              {q}
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ))}
        </div>
      </Card>

      <Card className="bg-ochre-50 border-ochre-100">
        <h2 className="font-bold">A guide, not a rule</h2>
        <p className="text-sm text-stone-700 mt-1 leading-relaxed">
          Lobola is about joining two families with respect, not buying a person. Every family sets its own
          expectations, and your elders know your family best. Use My Lobola to prepare, then let the
          conversation happen the right way.
        </p>
      </Card>

      <Button onClick={() => shareApp()} variant="secondary" className="w-full">
        <Share2 className="w-5 h-5" /> Share My Lobola with someone
      </Button>
    </div>
  );
}
