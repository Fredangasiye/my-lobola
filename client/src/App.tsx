import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { BookOpen, Calculator, Home as HomeIcon, MessageCircle } from "lucide-react";
import Home from "./components/Home";
import Estimator from "./components/Estimator";
import Uncle from "./components/Uncle";
import Learn from "./components/Learn";
import { FunCow } from "./components/ui";

export type Page = "home" | "estimate" | "uncle" | "learn";
const PAGES: Page[] = ["home", "estimate", "uncle", "learn"];

function readHash(): Page {
  const h = window.location.hash.replace(/^#\/?/, "").split("?")[0] as Page;
  return PAGES.includes(h) ? h : "home";
}

export function go(page: Page) {
  if (readHash() !== page || window.location.hash.includes("?")) window.location.hash = page === "home" ? "" : page;
  window.scrollTo({ top: 0 });
}

const NAV: { page: Page; label: string; Icon: typeof HomeIcon }[] = [
  { page: "home", label: "Home", Icon: HomeIcon },
  { page: "estimate", label: "Estimate", Icon: Calculator },
  { page: "uncle", label: "Ask Uncle", Icon: MessageCircle },
  { page: "learn", label: "Learn", Icon: BookOpen },
];

const TITLES: Record<Page, string> = {
  home: "My Lobola: a respectful lobola guide for South Africa",
  estimate: "Lobola estimate | My Lobola",
  uncle: "Ask Uncle Wisdom | My Lobola",
  learn: "How lobola works | My Lobola",
};

export default function App() {
  const [page, setPage] = useState<Page>(readHash);
  const [uncleSeed, setUncleSeed] = useState<string | null>(null);
  const [learnSection, setLearnSection] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => setPage(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = TITLES[page];
  }, [page]);

  const openLearn = (section: string) => {
    setLearnSection(section);
    go("learn");
  };

  const askUncle = (question?: string) => {
    setUncleSeed(question ?? null);
    go("uncle");
  };

  return (
    <div className="min-h-dvh bg-cream text-stone-800 flex flex-col">
      <header className="sticky top-0 z-30 bg-forest-800 text-white shadow-md pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-3xl px-4 h-14 flex items-center justify-between">
          <button onClick={() => go("home")} className="flex items-center gap-2 font-bold text-lg tracking-tight" aria-label="My Lobola home">
            <FunCow className="w-9 h-9 -my-1" />
            My Lobola
          </button>
          <nav className="hidden sm:flex gap-1" aria-label="Main">
            {NAV.map(({ page: p, label }) => (
              <button
                key={p}
                onClick={() => { setLearnSection(null); go(p); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                  page === p ? "bg-white text-forest-800" : "text-white/85 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 pt-5 pb-28 sm:pb-12">
        {page === "home" && <Home onAskUncle={askUncle} onOpenLearn={openLearn} />}
        {page === "estimate" && <Estimator onAskUncle={askUncle} />}
        {page === "uncle" && <Uncle seed={uncleSeed} onSeedUsed={() => setUncleSeed(null)} />}
        {page === "learn" && <Learn onAskUncle={askUncle} section={learnSection} />}
      </main>

      <footer className="hidden sm:block text-center text-xs text-stone-500 pb-8 px-4">
        My Lobola is a guide to start respectful conversations. Every family decides for itself. A vAIb idea.
      </footer>

      <nav
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-stone-200 pb-[env(safe-area-inset-bottom)]"
        aria-label="Main"
      >
        <div className="grid grid-cols-4">
          {NAV.map(({ page: p, label, Icon }) => (
            <button
              key={p}
              onClick={() => { setLearnSection(null); go(p); }}
              className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${
                page === p ? "text-forest-700" : "text-stone-500"
              }`}
              aria-current={page === p ? "page" : undefined}
            >
              <Icon className="w-5 h-5" strokeWidth={page === p ? 2.4 : 1.8} />
              {label}
            </button>
          ))}
        </div>
      </nav>
      <Analytics />
    </div>
  );
}
