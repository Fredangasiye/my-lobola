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

export function FunCow({ className = "" }: { className?: string }) {
  // Cartoon Nguni cow with a beaded necklace, the app's mascot.
  return (
    <svg viewBox="0 0 240 220" className={className} role="img" aria-label="Smiling cartoon cow">
      <path d="M84 60 C54 62 26 48 20 8 C34 30 54 38 86 42 Z" fill="#f4e6c8" stroke="#5b3a1e" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M156 60 C186 62 214 48 220 8 C206 30 186 38 154 42 Z" fill="#f4e6c8" stroke="#5b3a1e" strokeWidth="4" strokeLinejoin="round"/>
      <ellipse cx="50" cy="86" rx="30" ry="15" transform="rotate(-20 50 86)" fill="#8a4b2a" stroke="#5b3a1e" strokeWidth="4"/>
      <ellipse cx="54" cy="87" rx="16" ry="7" transform="rotate(-20 54 87)" fill="#f3b8a0"/>
      <ellipse cx="190" cy="86" rx="30" ry="15" transform="rotate(20 190 86)" fill="#8a4b2a" stroke="#5b3a1e" strokeWidth="4"/>
      <ellipse cx="186" cy="87" rx="16" ry="7" transform="rotate(20 186 87)" fill="#f3b8a0"/>
      <path d="M72 70 C72 40 168 40 168 70 L172 130 C172 165 150 186 120 186 C90 186 68 165 68 130 Z" fill="#fffaf2" stroke="#5b3a1e" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M74 66 C80 48 104 44 112 52 C108 70 96 86 74 92 Z" fill="#8a4b2a"/>
      <path d="M128 90 C130 78 150 76 158 84 C164 94 160 112 150 116 C138 118 126 104 128 90 Z" fill="#8a4b2a"/>
      <circle cx="139" cy="60" r="7" fill="#2b1a10"/>
      <path d="M104 52 q4 -14 12 -6 q4 -12 12 -2 q8 -8 10 8" fill="#8a4b2a" stroke="#5b3a1e" strokeWidth="3" strokeLinejoin="round"/>
      <ellipse cx="98" cy="100" rx="10" ry="12" fill="#2b1a10"/>
      <ellipse cx="142" cy="100" rx="10" ry="12" fill="#2b1a10"/>
      <circle cx="101" cy="96" r="3.6" fill="#fff"/>
      <circle cx="145" cy="96" r="3.6" fill="#fff"/>
      <ellipse cx="82" cy="124" rx="9" ry="5" fill="#f3a38a" opacity=".7"/>
      <ellipse cx="158" cy="124" rx="9" ry="5" fill="#f3a38a" opacity=".7"/>
      <ellipse cx="120" cy="152" rx="40" ry="28" fill="#f6c7b0" stroke="#5b3a1e" strokeWidth="4"/>
      <ellipse cx="106" cy="146" rx="5" ry="7" fill="#8a4b2a"/>
      <ellipse cx="134" cy="146" rx="5" ry="7" fill="#8a4b2a"/>
      <path d="M106 162 Q120 172 134 162" fill="none" stroke="#5b3a1e" strokeWidth="4" strokeLinecap="round"/>
      <path d="M78 178 Q120 206 162 178" fill="none" stroke="#5b3a1e" strokeWidth="3"/>
      <g stroke="#5b3a1e" strokeWidth="2">
      <circle cx="84" cy="184" r="6" fill="#e6a13a"/>
      <circle cx="97" cy="191" r="6" fill="#2b1a10"/>
      <circle cx="111" cy="195" r="6" fill="#d94f3d"/>
      <circle cx="125" cy="195" r="6" fill="#ffffff"/>
      <circle cx="139" cy="192" r="6" fill="#2f6fd0"/>
      <circle cx="152" cy="186" r="6" fill="#e6a13a"/>
      </g>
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
