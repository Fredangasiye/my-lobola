import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Check } from "lucide-react";

/** The app's mascot: a man carrying a cow with a LOBOLA tag. */
export function Mascot({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <picture>
      <source srcSet="/mascot.webp" type="image/webp" />
      <img
        src="/mascot.png"
        width={720}
        height={731}
        alt="A cartoon man carrying a big cow wearing a LOBOLA tag"
        className={`select-none pointer-events-none ${className}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

/** Round cow-head avatar used in the header. */
export function MascotHead({ className = "" }: { className?: string }) {
  return <img src="/mascot-head.webp" alt="" width={96} height={96} className={`rounded-full ${className}`} aria-hidden="true" />;
}

/** Fades and lifts its children into view when they scroll onto the screen. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style = { "--d": `${delay}ms` } as CSSProperties;
  return (
    <Tag ref={ref as never} style={style} className={`reveal ${shown ? "in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

/** Animates a number from its previous value to the new one. */
export function useCountUp(target: number, ms = 900) {
  const [value, setValue] = useState(target);
  const from = useRef(0);
  useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / ms));
      const eased = 1 - Math.pow(1 - k, 3);
      setValue(Math.round(a + (target - a) * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      from.current = target;
    };
  }, [target, ms]);
  return value;
}

export function Card({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`bg-white rounded-[28px] shadow-soft ring-1 ring-forest-950/[0.06] p-5 sm:p-6 ${className}`}>
      {children}
    </section>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp" | "sun";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const styles = {
    primary: "bg-gradient-to-b from-forest-600 to-forest-800 text-white shadow-[0_8px_20px_-8px_rgba(19,79,47,.7)] hover:brightness-110",
    sun: "relative overflow-hidden bg-gradient-to-b from-sun-300 to-sun-500 text-forest-950 shadow-glow hover:brightness-105",
    secondary: "bg-white text-forest-900 ring-1 ring-forest-950/15 hover:bg-forest-50",
    ghost: "text-stone-600 hover:bg-stone-900/5",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5b] shadow-[0_8px_20px_-8px_rgba(37,211,102,.8)]",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`press inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-bold text-[15px] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 ${styles} ${className}`}
    >
      {variant === "sun" && (
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-md motion-safe:animate-shine" aria-hidden="true" />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

export function Choice({
  selected,
  onClick,
  label,
  hint,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`press w-full text-left rounded-2xl border-2 px-4 py-3.5 ${
        selected
          ? "border-forest-700 bg-forest-50 shadow-[0_6px_18px_-10px_rgba(19,79,47,.6)]"
          : "border-stone-200/80 bg-white hover:border-forest-200"
      }`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="min-w-0">
          <span className="block font-semibold text-[15px]">{label}</span>
          {hint && <span className="block text-xs text-stone-500 mt-0.5 leading-snug">{hint}</span>}
        </span>
        <span
          className={`shrink-0 grid place-items-center w-6 h-6 rounded-full border-2 transition-all duration-200 ${
            selected ? "border-forest-700 bg-forest-700 scale-110" : "border-stone-300 scale-100"
          }`}
        >
          <Check className={`w-3.5 h-3.5 text-white transition-transform duration-200 ${selected ? "scale-100" : "scale-0"}`} strokeWidth={3.5} />
        </span>
      </span>
    </button>
  );
}

export function LiveDot({ live = true }: { live?: boolean }) {
  return (
    <span className="relative inline-flex w-2 h-2" aria-hidden="true">
      {live && <span className="absolute inset-0 rounded-full bg-emerald-400 motion-safe:animate-ping2" />}
      <span className={`relative inline-flex w-2 h-2 rounded-full ${live ? "bg-emerald-400" : "bg-stone-400"}`} />
    </span>
  );
}

export const TIKTOK_URL = "https://www.tiktok.com/@fredandrods";

export function TikTokIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.36-2.49V9.66a5.73 5.73 0 0 0-.76-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48Z" />
    </svg>
  );
}

export function TikTokCard() {
  return (
    <a
      href={TIKTOK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="press lift group relative flex items-center gap-3 overflow-hidden rounded-[24px] bg-[#0f0f10] p-4 text-white shadow-soft"
    >
      <span className="pointer-events-none absolute -left-8 -top-10 w-28 h-28 rounded-full bg-[#25f4ee]/25 blur-2xl" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-8 -bottom-10 w-28 h-28 rounded-full bg-[#fe2c55]/30 blur-2xl" aria-hidden="true" />
      <span className="relative grid place-items-center w-12 h-12 shrink-0 rounded-2xl bg-white text-[#0f0f10] shadow-[3px_3px_0_#fe2c55,-3px_-3px_0_#25f4ee]">
        <TikTokIcon className="w-6 h-6" />
      </span>
      <span className="relative min-w-0">
        <span className="block font-display font-extrabold text-[16px] leading-snug">Follow Fred &amp; Rods on TikTok</span>
        <span className="block text-xs text-white/70 mt-0.5 leading-snug">@fredandrods · We ask questions to help you think</span>
      </span>
      <span className="relative ml-auto shrink-0 rounded-full bg-[#fe2c55] px-3.5 py-1.5 text-sm font-bold transition-transform group-hover:scale-105">
        Follow
      </span>
    </a>
  );
}
