import { useEffect } from "react";
import { Calculator, ExternalLink, MessageCircle } from "lucide-react";
import { go } from "../App";
import { Button, Card, Reveal, TikTokCard } from "./ui";
import { BUDGET_EXTRAS, CULTURES, NON_AFRICAN_GUIDANCE, STAGES, TIPS } from "../lib/content";
import { ALTERNATIVES, COUPLES, FAIR_LOBOLA, LEGAL_NOTE, STATS, STORIES, WORLD, type Source } from "../lib/guide";
import { niceDate, usePrices } from "../lib/prices";
import { rand } from "../lib/calc";

export const LEARN_SECTIONS = [
  { id: "steps", label: "The steps" },
  { id: "fair", label: "Too much?" },
  { id: "other-ways", label: "Other ways to pay" },
  { id: "numbers", label: "Numbers" },
  { id: "stories", label: "True stories" },
  { id: "couples", label: "Famous couples" },
  { id: "world", label: "Around the world" },
] as const;

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SourceLink({ source }: { source: Source }) {
  if (!source.url) return <span className="text-xs text-stone-500">Source: {source.name}</span>;
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-stone-500 underline">
      Source: {source.name} <ExternalLink className="w-3 h-3" />
    </a>
  );
}

export default function Learn({ onAskUncle, section }: { onAskUncle: (q?: string) => void; section?: string | null }) {
  const prices = usePrices();
  useEffect(() => {
    if (section) setTimeout(() => scrollToSection(section), 80);
  }, [section]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-[34px] leading-tight font-extrabold">How lobola <span className="text-ochre-500">works</span></h1>
        <p className="text-stone-600 mt-1">
          Lobola joins two families. Customs differ between cultures and between families, so treat this as an
          outline and ask your elders about yours.
        </p>
      </div>

      <nav className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-30 -mx-4 px-4 py-2.5 bg-cream/85 backdrop-blur-xl flex gap-2 overflow-x-auto no-scrollbar" aria-label="Sections">
        {LEARN_SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollToSection(s.id)}
            className="press shrink-0 rounded-full bg-white ring-1 ring-forest-950/10 shadow-soft px-3.5 py-1.5 text-sm font-semibold text-forest-900 hover:bg-forest-50"
          >
            {s.label}
          </button>
        ))}
      </nav>

      <Reveal>

      <Card>
        <h2 id="steps" className="font-display font-extrabold text-xl scroll-mt-28">The steps</h2>
        <ol className="mt-3 space-y-4">
          {STAGES.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-b from-sun-300 to-sun-500 text-forest-950 text-sm font-extrabold grid place-items-center shadow-glow">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-[15px] text-stone-700 mt-0.5 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
      </Reveal>

      <Reveal>

      <Card>
        <h2 className="font-display font-extrabold text-xl">What it's called</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {CULTURES.filter((c) => c.id !== "mixed").map((c) => (
            <div key={c.id} className="rounded-xl bg-forest-50 px-3 py-2">
              <div className="text-xs text-stone-500">{c.name}</div>
              <div className="font-semibold text-forest-900">{c.term}</div>
            </div>
          ))}
        </div>
      </Card>
      </Reveal>

      <Reveal>

      <Card>
        <h2 className="font-display font-extrabold text-xl">Tips for the groom's side</h2>
        <ul className="mt-2 space-y-2 list-disc pl-5 text-[15px]">
          {TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>
      </Reveal>

      <Reveal>

      <Card>
        <h2 className="font-display font-extrabold text-xl">Costs beyond the lobola</h2>
        <ul className="mt-2 space-y-2">
          {BUDGET_EXTRAS.map((b) => (
            <li key={b.item} className="text-[15px]">
              <span className="font-medium">{b.item}</span>
              <span className="block text-sm text-stone-500">{b.note}</span>
            </li>
          ))}
        </ul>
      </Card>
      </Reveal>

      <Reveal>

      <Card className="bg-ochre-50 border-ochre-100">
        <h2 className="font-display font-extrabold text-xl">If you're not from an African culture</h2>
        <ul className="mt-2 space-y-2 list-disc pl-5 text-[15px]">
          {NON_AFRICAN_GUIDANCE.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>
      </Reveal>


      <Reveal>


      <Card>
        <h2 id="fair" className="font-display font-extrabold text-xl scroll-mt-28">When lobola gets too much</h2>
        <p className="text-[15px] text-stone-700 mt-2 leading-relaxed">{FAIR_LOBOLA.intro}</p>
        <h3 className="font-semibold mt-4">Signs it may be going beyond custom</h3>
        <ul className="mt-2 space-y-1.5 list-disc pl-5 text-[15px]">
          {FAIR_LOBOLA.signs.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h3 className="font-semibold mt-4">What you can do, respectfully</h3>
        <ul className="mt-2 space-y-1.5 list-disc pl-5 text-[15px]">
          {FAIR_LOBOLA.responses.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="text-sm text-stone-600 mt-4 bg-forest-50 rounded-xl p-3">{FAIR_LOBOLA.balance}</p>
        <div className="mt-3 flex flex-col gap-1">
          {FAIR_LOBOLA.sources.map((s) => (
            <SourceLink key={s.name} source={s} />
          ))}
        </div>
        <Button variant="secondary" className="w-full mt-4" onClick={() => onAskUncle("Her family is asking for more than we can afford. How do we raise it respectfully?")}>
          <MessageCircle className="w-5 h-5" /> Ask Uncle how to raise it
        </Button>
      </Card>
      </Reveal>

      <Reveal>

      <Card>
        <h2 id="other-ways" className="font-display font-extrabold text-xl scroll-mt-28">Other ways to honour her family</h2>
        <p className="text-sm text-stone-600 mt-1">Every option here works only if both families agree to it during the talks.</p>
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          {ALTERNATIVES.map((a) => (
            <div key={a.title} className="rounded-xl bg-forest-50 p-3">
              <h3 className="font-semibold text-forest-900">{a.title}</h3>
              <p className="text-sm text-stone-700 mt-1 leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-stone-200 p-3">
          <h3 className="font-semibold text-sm">What the law says</h3>
          <p className="text-sm text-stone-700 mt-1 leading-relaxed">{LEGAL_NOTE.text}</p>
          <div className="mt-2">
            <SourceLink source={LEGAL_NOTE.source} />
          </div>
        </div>
      </Card>
      </Reveal>

      <Reveal>

      <Card>
        <h2 id="numbers" className="font-display font-extrabold text-xl scroll-mt-28">Lobola in numbers</h2>
        <div className="mt-3 space-y-3">
          <div className="rounded-xl bg-ochre-50 p-3">
            <div className="text-2xl font-extrabold text-forest-800">{rand(prices.cowPerHead)}</div>
            <div className="text-[15px]">average asking price for a cow in South Africa</div>
            <div className="mt-1">
              <SourceLink source={{ name: `${prices.source}, ${niceDate(prices.asOf)}`, url: prices.sourceUrl }} />
            </div>
          </div>
          {STATS.map((s) => (
            <div key={s.label} className="rounded-xl bg-stone-50 p-3">
              <div className="text-2xl font-extrabold text-forest-800">{s.figure}</div>
              <div className="text-[15px]">{s.label}</div>
              {s.note && <div className="text-xs text-stone-500 mt-1">{s.note}</div>}
              <div className="mt-1">
                <SourceLink source={s.source} />
              </div>
            </div>
          ))}
        </div>
      </Card>
      </Reveal>

      <Reveal>

      <Card>
        <h2 id="stories" className="font-display font-extrabold text-xl scroll-mt-28">True stories from the gate</h2>
        <p className="text-sm text-stone-600 mt-1">Real negotiations that made the news. We leave out people's names.</p>
        <div className="mt-3 space-y-3">
          {STORIES.map((s) => (
            <article key={s.title} className="rounded-xl border border-stone-200 p-3">
              <div className="flex items-center gap-2">
                <span className="text-lg" aria-hidden="true">{s.kind === "funny" ? "😂" : "😬"}</span>
                <h3 className="font-semibold">{s.title}</h3>
                <span
                  className={`ml-auto shrink-0 text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${
                    s.kind === "funny" ? "bg-ochre-100 text-ochre-800" : "bg-red-50 text-clay"
                  }`}
                >
                  {s.kind === "funny" ? "Funny" : "Disaster"}
                </span>
              </div>
              <p className="text-[15px] text-stone-700 mt-1.5 leading-relaxed">{s.text}</p>
              <p className="text-sm mt-2">
                <span className="font-semibold text-forest-800">Lesson: </span>
                {s.lesson}
              </p>
              <div className="mt-1">
                <SourceLink source={s.source} />
              </div>
            </article>
          ))}
        </div>
      </Card>
      </Reveal>


      <Reveal>
      <section className="rounded-[28px] bg-forest-950 text-cream p-5 shadow-lift relative overflow-hidden">
        <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sun-400/20 blur-3xl" aria-hidden="true" />
        <h2 id="couples" className="font-display font-extrabold text-xl scroll-mt-28 relative">
          Famous couples, <span className="text-gradient">in their own words</span>
        </h2>
        <p className="text-sm text-cream/70 mt-1 relative">
          Lobola stories that well-known couples chose to share in public. No prices, no ratings, just what they said.
        </p>
        <div className="mt-4 -mx-5 px-5 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 relative">
          {COUPLES.map((c) => (
            <article
              key={c.names}
              className="snap-start shrink-0 w-[82%] sm:w-[46%] rounded-[24px] bg-white/[0.06] ring-1 ring-white/10 p-4 flex flex-col"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2" aria-hidden="true">
                  {c.initials.map((x, i) => (
                    <span
                      key={i}
                      className={`grid place-items-center w-9 h-9 rounded-full font-display font-extrabold text-sm ring-2 ring-forest-950 ${
                        i === 0 ? "bg-gradient-to-b from-sun-300 to-sun-500 text-forest-950" : "bg-gradient-to-b from-ochre-200 to-ochre-400 text-forest-950"
                      }`}
                    >
                      {x}
                    </span>
                  ))}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold leading-tight">{c.names}</h3>
                  <div className="text-[11px] uppercase tracking-wide text-sun-300/90 font-semibold">{c.when}</div>
                </div>
              </div>
              <p className="text-xs text-cream/60 mt-2">{c.who}</p>
              <div className="mt-3 font-display font-bold text-[17px] leading-snug">{c.title}</div>
              {c.quote && (
                <blockquote className="mt-2 border-l-4 border-sun-400 pl-3 text-[15px] italic text-cream/90 leading-relaxed">
                  &ldquo;{c.quote}&rdquo;
                </blockquote>
              )}
              <p className="text-sm text-cream/80 mt-2 leading-relaxed">{c.text}</p>
              <p className="text-sm mt-3 rounded-2xl bg-sun-400/10 ring-1 ring-sun-400/20 p-3">
                <span className="font-semibold text-sun-300">What we can learn: </span>
                {c.lesson}
              </p>
              <div className="mt-auto pt-3 flex flex-wrap gap-x-3 gap-y-1">
                {c.sources.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-cream/60 underline"
                  >
                    Source: {s.name} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="text-xs text-cream/50 mt-3 relative">Swipe for more. Each story links to the news report it comes from.</p>
      </section>
      </Reveal>

      <Reveal>

      <Card>
        <h2 id="world" className="font-display font-extrabold text-xl scroll-mt-28">Around the world</h2>
        <p className="text-sm text-stone-600 mt-1">Bride price, dowry and gifts: who gives to whom, and what it's called.</p>
        <div className="mt-3 space-y-2">
          {WORLD.map((w) => (
            <div key={w.place} className="rounded-xl bg-stone-50 p-3">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="font-semibold">{w.place}</h3>
                <span className="text-sm text-stone-600">{w.name}</span>
              </div>
              <div className="text-xs font-semibold text-forest-700 mt-0.5">{w.flow}</div>
              <p className="text-sm text-stone-700 mt-1 leading-relaxed">{w.text}</p>
              {w.source && (
                <div className="mt-1">
                  <SourceLink source={w.source} />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-3">
        <Button onClick={() => go("estimate")}>
          <Calculator className="w-5 h-5" /> Get my estimate
        </Button>
        <Button variant="secondary" onClick={() => onAskUncle()}>
          <MessageCircle className="w-5 h-5" /> Ask Uncle Wisdom
        </Button>
      </div>

      <TikTokCard />
    </div>
  );
}
