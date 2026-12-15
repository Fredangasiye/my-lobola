import { Calculator, MessageCircle } from "lucide-react";
import { go } from "../App";
import { Button, Card } from "./ui";
import { BUDGET_EXTRAS, CULTURES, NON_AFRICAN_GUIDANCE, STAGES, TIPS } from "../lib/content";

export default function Learn({ onAskUncle }: { onAskUncle: (q?: string) => void }) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold">How lobola works</h1>
        <p className="text-stone-600 mt-1">
          Lobola joins two families. Customs differ between cultures and between families, so treat this as an
          outline and ask your elders about yours.
        </p>
      </div>

      <Card>
        <h2 className="font-bold text-lg">The steps</h2>
        <ol className="mt-3 space-y-4">
          {STAGES.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="shrink-0 w-7 h-7 rounded-full bg-forest-700 text-white text-sm font-bold grid place-items-center">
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

      <Card>
        <h2 className="font-bold text-lg">What it's called</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {CULTURES.filter((c) => c.id !== "mixed").map((c) => (
            <div key={c.id} className="rounded-xl bg-forest-50 px-3 py-2">
              <div className="text-xs text-stone-500">{c.name}</div>
              <div className="font-semibold text-forest-900">{c.term}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-lg">Tips for the groom's side</h2>
        <ul className="mt-2 space-y-2 list-disc pl-5 text-[15px]">
          {TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="font-bold text-lg">Costs beyond the lobola</h2>
        <ul className="mt-2 space-y-2">
          {BUDGET_EXTRAS.map((b) => (
            <li key={b.item} className="text-[15px]">
              <span className="font-medium">{b.item}</span>
              <span className="block text-sm text-stone-500">{b.note}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="bg-ochre-50 border-ochre-100">
        <h2 className="font-bold text-lg">If you're not from an African culture</h2>
        <ul className="mt-2 space-y-2 list-disc pl-5 text-[15px]">
          {NON_AFRICAN_GUIDANCE.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>

      <div className="grid sm:grid-cols-2 gap-3">
        <Button onClick={() => go("estimate")}>
          <Calculator className="w-5 h-5" /> Get my estimate
        </Button>
        <Button variant="secondary" onClick={() => onAskUncle()}>
          <MessageCircle className="w-5 h-5" /> Ask Uncle Wisdom
        </Button>
      </div>
    </div>
  );
}
