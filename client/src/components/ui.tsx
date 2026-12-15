import type { ReactNode } from "react";

export function CowMark({ className = "" }: { className?: string }) {
  // Simple cattle head mark, drawn so it works without an image request.
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#e6a13a" />
      <path d="M12 20c4 6 9 8 14 8h12c5 0 10-2 14-8-1 7-5 11-10 13v9c0 7-5 12-10 12s-10-5-10-12v-9c-5-2-9-6-10-13z" fill="#fffaf2" />
      <circle cx="26" cy="36" r="2.4" fill="#134f2f" />
      <circle cx="38" cy="36" r="2.4" fill="#134f2f" />
      <ellipse cx="32" cy="47" rx="6" ry="4" fill="#f3c9a8" />
      <circle cx="29.5" cy="47" r="1.1" fill="#8a4b2a" />
      <circle cx="34.5" cy="47" r="1.1" fill="#8a4b2a" />
    </svg>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`bg-white rounded-2xl shadow-sm border border-stone-200/80 p-5 ${className}`}>{children}</section>;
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
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const styles = {
    primary: "bg-forest-700 text-white hover:bg-forest-800 active:bg-forest-900",
    secondary: "bg-white text-forest-800 border border-forest-700/30 hover:bg-forest-50",
    ghost: "text-stone-600 hover:bg-stone-100",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5b]",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-[15px] transition disabled:opacity-50 disabled:cursor-not-allowed ${styles} ${className}`}
    >
      {children}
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
      className={`w-full text-left rounded-xl border px-4 py-3 transition ${
        selected
          ? "border-forest-700 bg-forest-50 ring-2 ring-forest-700/20"
          : "border-stone-200 bg-white hover:border-stone-300"
      }`}
    >
      <span className="flex items-center justify-between gap-3">
        <span>
          <span className="block font-medium">{label}</span>
          {hint && <span className="block text-xs text-stone-500 mt-0.5">{hint}</span>}
        </span>
        <span
          className={`shrink-0 w-5 h-5 rounded-full border-2 ${
            selected ? "border-forest-700 bg-forest-700 shadow-[inset_0_0_0_3px_white]" : "border-stone-300"
          }`}
        />
      </span>
    </button>
  );
}
