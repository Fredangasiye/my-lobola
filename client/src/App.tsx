import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { BookOpen, Calculator, Home as HomeIcon, MessageCircle, Share2 } from "lucide-react";
import Home from "./components/Home";
import Estimator from "./components/Estimator";
import Uncle from "./components/Uncle";
import Learn from "./components/Learn";
import { MascotHead, TIKTOK_URL, TikTokIcon } from "./components/ui";
import { shareApp } from "./lib/share";

export type Page = "home" | "estimate" | "uncle" | "learn";
const PAGES: Page[] = ["home", "estimate", "uncle", "learn"];

function readHash(): Page {
  const h = window.location.hash.replace(/^#\/?/, "").split("?")[0] as Page;
  return PAGES.includes(h) ? h : "home";
}

export function go(page: Page) {
  if (readHash() !== page || window.location.hash.includes("?")) window.location.hash = page === "home" ? "" : page;
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

const NAV: { page: Page; label: string; Icon: typeof HomeIcon }[] = [
  { page: "home", label: "Home", Icon: HomeIcon },
  { page: "estimate", label: "Calculator", Icon: Calculator },
  { page: "uncle", label: "Ask Uncle", Icon: MessageCircle },
  { page: "learn", label: "Learn", Icon: BookOpen },
];

const MOBILE_ORDER: Page[] = ["home", "learn", "estimate", "uncle"];

const TITLES: Record<Page, string> = {
  home: "My Lobola: work out your lobola in a minute",
  estimate: "Lobola calculator | My Lobola",
  uncle: "Ask Uncle Wisdom | My Lobola",
  learn: "How lobola works | My Lobola",
};

export default function App() {
  const [page, setPage] = useState<Page>(readHash);
  const [uncleSeed, setUncleSeed] = useState<string | null>(null);
  const [learnSection, setLearnSection] = useState<string | null>(null);
  const [startCulture, setStartCulture] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [linkKey, setLinkKey] = useState(0);

  useEffect(() => {
    const onHash = () => {
      setPage(readHash());
      // A shared estimate link opened while the app is already open: remount so it is read.
      if (window.location.hash.includes("?")) setLinkKey((k) => k + 1);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  const startEstimate = (culture?: string) => {
    setStartCulture(culture ?? "");
    go("estimate");
  };

  const nav = (p: Page) => {
    setLearnSection(null);
    if (p === "estimate") setStartCulture(null);
    go(p);
  };

  return (
    <div className="min-h-dvh text-stone-800 flex flex-col overflow-x-clip">
      <header
        className={`sticky top-0 z-40 pt-[env(safe-area-inset-top)] text-white transition-shadow duration-300 bg-forest-950/90 backdrop-blur-xl ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(0,0,0,.55)]" : ""
        }`}
      >
        <div className="mx-auto max-w-3xl px-4 h-14 flex items-center justify-between">
          <button onClick={() => nav("home")} className="press flex items-center gap-2.5" aria-label="My Lobola home">
            <MascotHead className="w-9 h-9 ring-2 ring-sun-500/70" />
            <span className="font-display font-extrabold text-[19px] tracking-tight">
              My <span className="text-sun-400">Lobola</span>
            </span>
          </button>
          <nav className="hidden sm:flex gap-1" aria-label="Main">
            {NAV.map(({ page: p, label }) => (
              <button
                key={p}
                onClick={() => nav(p)}
                className={`press px-3.5 py-1.5 rounded-full text-sm font-semibold ${
                  page === p ? "bg-sun-500 text-forest-950" : "text-white/80 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main key={`${page}-${linkKey}`} className="flex-1 mx-auto w-full max-w-3xl px-4 pt-5 pb-36 sm:pb-14 motion-safe:animate-page-in">
        {page === "home" && <Home onAskUncle={askUncle} onOpenLearn={openLearn} onStart={startEstimate} />}
        {page === "estimate" && (
          <Estimator onAskUncle={askUncle} startCulture={startCulture} onStartUsed={() => setStartCulture(null)} />
        )}
        {page === "uncle" && <Uncle seed={uncleSeed} onSeedUsed={() => setUncleSeed(null)} />}
        {page === "learn" && <Learn onAskUncle={askUncle} section={learnSection} />}
      </main>

      <footer className="hidden sm:block text-center text-xs text-stone-500 pb-8 px-4">
        My Lobola is a guide to start respectful conversations. Every family decides for itself. A vAIb idea.
        <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-center gap-1.5 font-semibold text-stone-600 hover:text-forest-700">
          <TikTokIcon className="w-4 h-4" /> Follow Fred &amp; Rods on TikTok
        </a>
      </footer>

      <nav
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] pointer-events-none"
        aria-label="Main"
      >
        <div className="pointer-events-auto mx-auto max-w-md grid grid-cols-5 items-end rounded-[26px] bg-forest-950/90 backdrop-blur-xl ring-1 ring-white/10 shadow-[0_18px_40px_-12px_rgba(8,36,26,.7)] px-1.5 py-1.5">
          {MOBILE_ORDER.map((p) => {
            const { label, Icon } = NAV.find((n) => n.page === p)!;
            const active = page === p;
            if (p === "estimate") {
              return (
                <button
                  key={p}
                  onClick={() => nav(p)}
                  className="press flex flex-col items-center -mt-6"
                  aria-current={active ? "page" : undefined}
                >
                  <span
                    className={`grid place-items-center w-14 h-14 rounded-full bg-gradient-to-b from-sun-300 to-sun-500 text-forest-950 shadow-glow ring-4 ring-cream ${
                      active ? "scale-105" : ""
                    } transition-transform`}
                  >
                    <Calculator className="w-6 h-6" strokeWidth={2.4} />
                  </span>
                  <span className={`mt-0.5 text-[11px] font-bold ${active ? "text-sun-400" : "text-white/75"}`}>{label}</span>
                </button>
              );
            }
            return (
              <button
                key={p}
                onClick={() => nav(p)}
                className="press relative flex flex-col items-center gap-0.5 py-2 rounded-[20px]"
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={`absolute inset-x-2 inset-y-0.5 rounded-[18px] bg-white/10 transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}
                />
                <Icon className={`relative w-[22px] h-[22px] ${active ? "text-sun-400" : "text-white/70"}`} strokeWidth={active ? 2.4 : 1.9} />
                <span className={`relative text-[11px] font-semibold ${active ? "text-white" : "text-white/65"}`}>{label}</span>
              </button>
            );
          })}
          <button onClick={() => shareApp()} className="press flex flex-col items-center gap-0.5 py-2" aria-label="Share My Lobola">
            <Share2 className="w-[22px] h-[22px] text-white/70" strokeWidth={1.9} />
            <span className="text-[11px] font-semibold text-white/65">Share</span>
          </button>
        </div>
      </nav>
      <Analytics />
    </div>
  );
}
