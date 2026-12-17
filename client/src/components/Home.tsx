import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calculator, ChevronRight, MessageCircle, ArrowUpRight, TrendingUp } from "lucide-react";
import { Button, Card, LiveDot, Mascot, Reveal, TikTokCard } from "./ui";
import { CULTURES, SUGGESTED_QUESTIONS } from "../lib/content";
import { STATS } from "../lib/guide";
import { niceDate, usePrices } from "../lib/prices";
import { rand } from "../lib/calc";

const EXPLORE = [
  { id: "fair", emoji: "⚖️", title: "Asking too much?", text: "Spot inflated lobola and raise it kindly.", bg: "from-rose-500 to-orange-400" },
  { id: "other-ways", emoji: "💍", title: "Other ways to pay", text: "Instalments, the wedding instead, and more.", bg: "from-sky-500 to-indigo-500" },
  { id: "stories", emoji: "😂", title: "True stories", text: "Funny and disastrous days at the gate.", bg: "from-amber-400 to-orange-500" },
  { id: "world", emoji: "🌍", title: "Around the world", text: "Bride price, dowry and mahr.", bg: "from-emerald-500 to-teal-600" },
];

const MOOS = ["Sawubona!", "Molweni!", "Dumelang!", "Avuxeni!", "He's heavy, hey!", "Moo-lweni!", "Let's work it out!"];

function useParallax(strength = 0.25) {
  const [y, setY] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(Math.min(window.scrollY, 600) * strength));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [strength]);
  return y;
}

export default function Home({
  onAskUncle,
  onOpenLearn,
  onStart,
}: {
  onAskUncle: (q?: string) => void;
  onOpenLearn: (section: string) => void;
  onStart: (culture?: string) => void;
}) {
  const prices = usePrices();
  const [moo, setMoo] = useState(0);
  const [wiggle, setWiggle] = useState(false);
  const shift = useParallax(0.22);
  const bubbleKey = useRef(0);

  const tapMascot = () => {
    bubbleKey.current += 1;
    setMoo((m) => (m + 1) % MOOS.length);
    setWiggle(true);
    navigator.vibrate?.(12);
    window.setTimeout(() => setWiggle(false), 650);
  };

  const stats = STATS.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="relative -mx-4 -mt-5 sm:mx-0 sm:mt-0 overflow-hidden rounded-b-[40px] sm:rounded-[40px] bg-forest-950 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-sun-500/25 blur-3xl motion-safe:animate-blob" />
          <div className="absolute top-40 -left-24 w-72 h-72 rounded-full bg-forest-600/40 blur-3xl motion-safe:animate-blob [animation-delay:-6s]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "18px 18px" }}
          />
        </div>

        <div className="relative px-5 pt-6 pb-14 sm:px-10 sm:pt-10 sm:grid sm:grid-cols-[1.1fr_1fr] sm:items-center sm:gap-6">
          <div>
            <h1 className="font-display font-extrabold text-[46px] leading-[0.95] sm:text-6xl">
              Paying too many{" "}
              <span className="relative whitespace-nowrap text-gradient">
                cows?
                <svg viewBox="0 0 120 12" className="absolute left-0 -bottom-2 w-full h-3" aria-hidden="true" preserveAspectRatio="none">
                  <path d="M2 8 C30 2, 70 2, 118 7" fill="none" stroke="#f6c21a" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-4 text-white/75 text-[15px]">Find a fair number in a minute.</p>
          </div>

          <button
            type="button"
            onClick={tapMascot}
            aria-label="Tap the mascot"
            className="relative mx-auto mt-4 sm:mt-0 block w-[64%] max-w-[260px] focus:outline-none"
            style={{ transform: `translateY(${shift}px)` }}
          >
            <span className="absolute inset-[10%] rounded-full bg-sun-500/30 blur-2xl" aria-hidden="true" />
            <span
              key={bubbleKey.current}
              className="absolute -top-1 -left-2 z-10 whitespace-nowrap rounded-2xl rounded-br-sm bg-white text-forest-950 text-sm font-extrabold px-3 py-1.5 shadow-lift motion-safe:animate-bubble"
            >
              {MOOS[moo]}
            </span>
            <span className={`block ${wiggle ? "motion-safe:animate-wiggle" : "motion-safe:animate-float"}`}>
              <Mascot eager className="relative w-full h-auto drop-shadow-[0_24px_30px_rgba(0,0,0,.45)]" />
            </span>
          </button>
        </div>
        <div className="ndebele h-3 opacity-90" aria-hidden="true" />
      </section>

      {/* Calculator: the main feature */}
      <section className="relative !-mt-12 z-10">
        <div className="rounded-[30px] bg-white shadow-lift ring-1 ring-forest-950/5 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-extrabold text-2xl leading-tight">Lobola calculator</h2>
              <p className="text-sm text-stone-500 mt-0.5">Start with her family's culture</p>
            </div>
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-sun-400/25 text-forest-900 shrink-0">
              <Calculator className="w-6 h-6" />
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {CULTURES.filter((c) => c.id !== "mixed").map((c, i) => (
              <button
                key={c.id}
                onClick={() => onStart(c.id)}
                style={{ animationDelay: `${120 + i * 40}ms` }}
                className="press motion-safe:animate-pop rounded-2xl bg-sand hover:bg-forest-50 ring-1 ring-forest-950/5 hover:ring-forest-600/40 px-2 py-3 text-center"
              >
                <span className="block font-bold text-[15px] text-forest-950">{c.name}</span>
                <span className="block text-[11px] text-stone-500 truncate">{c.term.split(" ")[0]}</span>
              </button>
            ))}
          </div>
          <button onClick={() => onStart("mixed")} className="press mt-2 w-full rounded-2xl bg-sand hover:bg-forest-50 py-2.5 text-sm font-semibold text-forest-900">
            Mixed or other culture
          </button>

          <Button variant="sun" onClick={() => onStart()} className="mt-4 w-full text-base py-4">
            Calculate my lobola <ArrowRight className="w-5 h-5" />
          </Button>

          <button
            onClick={() => onStart()}
            className="mt-3 w-full flex items-center gap-2 justify-center text-xs text-stone-500"
          >
            <LiveDot live={prices.live} />
            Cow price today <strong className="text-forest-900">{rand(prices.cowPerHead)}</strong>
            <span className="truncate">· {prices.live ? "live" : "last checked"}, {niceDate(prices.asOf)}</span>
          </button>
        </div>
      </section>

      {/* Numbers strip */}
      <Reveal>
        <div className="-mx-4 px-4 flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
          <button
            onClick={() => onStart()}
            className="press snap-start shrink-0 w-[70%] max-w-[260px] text-left rounded-[24px] bg-gradient-to-br from-forest-800 to-forest-950 text-white p-4 shadow-soft"
          >
            <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sun-300">
              <TrendingUp className="w-4 h-4" /> Cow price today
            </span>
            <span className="mt-1 block font-display font-extrabold text-3xl">{rand(prices.cowPerHead)}</span>
            <span className="block text-xs text-white/60 mt-1 truncate">Average asking price, {prices.source}</span>
          </button>
          {stats.map((s) => (
            <button
              key={s.label}
              onClick={() => onOpenLearn("numbers")}
              className="press snap-start shrink-0 w-[70%] max-w-[260px] text-left rounded-[24px] bg-white ring-1 ring-forest-950/5 p-4 shadow-soft"
            >
              <span className="block font-display font-extrabold text-3xl text-forest-900">{s.figure}</span>
              <span className="block text-[13px] text-stone-600 mt-1 leading-snug line-clamp-3">{s.label}</span>
              <span className="mt-2 inline-block rounded-full bg-forest-50 px-2 py-0.5 text-[10px] font-semibold text-forest-700">{s.source.name.replace(/ \(.*\)$/, "")}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Explore */}
      <div>
        <Reveal>
          <div className="flex items-end justify-between px-1">
            <h2 className="font-display font-extrabold text-xl">Explore</h2>
            <button onClick={() => onOpenLearn("steps")} className="text-sm font-semibold text-forest-700 flex items-center">
              All topics <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
        <Reveal>
          <button
            onClick={() => onOpenLearn("couples")}
            className="press lift mt-3 w-full text-left rounded-[24px] bg-forest-950 text-cream p-4 shadow-soft relative overflow-hidden flex items-center gap-3"
          >
            <span className="pointer-events-none absolute -right-10 -top-10 w-32 h-32 rounded-full bg-sun-400/25 blur-2xl" aria-hidden="true" />
            <span className="grid place-items-center w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-b from-sun-300 to-sun-500 text-2xl shadow-glow" aria-hidden="true">
              💛
            </span>
            <span className="min-w-0 relative">
              <span className="block font-display font-bold text-[16px] leading-snug">Famous couples' lobola stories</span>
              <span className="block text-xs text-cream/70 mt-0.5 leading-snug">Anele & Buzza, Thabo & Bokang and more, in their own words.</span>
            </span>
            <ChevronRight className="w-5 h-5 ml-auto shrink-0 text-sun-300 relative" />
          </button>
        </Reveal>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {EXPLORE.map((x, i) => (
            <Reveal key={x.id} delay={i * 70}>
              <button
                onClick={() => onOpenLearn(x.id)}
                className={`group press lift relative h-full min-h-[156px] w-full overflow-hidden text-left rounded-[26px] bg-gradient-to-br ${x.bg} p-4 text-white shadow-soft`}
              >
                <span className="pointer-events-none absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/15" aria-hidden="true" />
                <span
                  className="pointer-events-none absolute -right-2 -bottom-3 text-[64px] leading-none rotate-12 drop-shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-0"
                  aria-hidden="true"
                >
                  {x.emoji}
                </span>
                <span className="relative grid place-items-center w-8 h-8 rounded-full bg-white/25 backdrop-blur-sm" aria-hidden="true">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <h3 className="relative mt-3 font-display font-extrabold text-[18px] leading-tight drop-shadow-sm pr-6">{x.title}</h3>
                <p className="relative text-[12px] text-white/90 mt-1 leading-snug pr-8">{x.text}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Uncle */}
      <Reveal>
        <Card className="overflow-hidden relative">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-12 h-12 rounded-full bg-gradient-to-b from-sun-300 to-sun-500 text-2xl shadow-glow" aria-hidden="true">
              👴🏿
            </span>
            <div>
              <h2 className="font-display font-extrabold text-xl leading-tight">Ask Uncle Wisdom</h2>
              <p className="text-xs text-stone-500">The questions you're shy to ask at home</p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {SUGGESTED_QUESTIONS.slice(0, 4).map((q, i) => (
              <button
                key={q}
                onClick={() => onAskUncle(q)}
                className={`press flex items-center justify-between gap-3 text-left rounded-2xl px-4 py-3 text-[15px] ${
                  i % 2 === 0 ? "bg-forest-50 text-forest-950 rounded-bl-md" : "bg-sand text-stone-800 rounded-br-md"
                }`}
              >
                {q}
                <ArrowRight className="w-4 h-4 shrink-0 opacity-60" />
              </button>
            ))}
          </div>
          <Button onClick={() => onAskUncle()} className="mt-4 w-full">
            <MessageCircle className="w-5 h-5" /> Ask your own question
          </Button>
        </Card>
      </Reveal>

      <Reveal>
        <div className="rounded-[28px] bg-gradient-to-br from-ochre-50 to-sand ring-1 ring-ochre-200/60 p-5">
          <h2 className="font-display font-bold text-lg">A guide, not a rule</h2>
          <p className="text-sm text-stone-700 mt-1 leading-relaxed">
            Lobola is about joining two families with respect, not buying a person. Every family sets its own
            expectations, and your elders know your family best.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <TikTokCard />
      </Reveal>
    </div>
  );
}
