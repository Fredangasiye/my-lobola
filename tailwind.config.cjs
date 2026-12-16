/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#eef7f1", 100: "#d8eedf", 200: "#b3dcc1", 400: "#4fa774", 600: "#1f7a43", 700: "#17633a", 800: "#134f2f", 900: "#0f3d25", 950: "#08241a" },
        ochre: { 50: "#fdf7ec", 100: "#faecd0", 200: "#f3d7a3", 400: "#e6a13a", 500: "#d98a1c", 600: "#b86e12", 800: "#7a4708" },
        sun: { 300: "#ffe07a", 400: "#f8cc35", 500: "#f6c21a", 600: "#dca700" },
        cream: "#fffaf2",
        sand: "#f6efe2",
        clay: "#8a4b2a",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ['"Bricolage Grotesque Variable"', '"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(8,36,26,.06), 0 10px 30px -12px rgba(8,36,26,.18)",
        lift: "0 2px 4px rgba(8,36,26,.08), 0 22px 44px -18px rgba(8,36,26,.35)",
        glow: "0 10px 30px -8px rgba(246,194,26,.65)",
      },
      keyframes: {
        float: { "0%, 100%": { transform: "translateY(0) rotate(-1.5deg)" }, "50%": { transform: "translateY(-10px) rotate(1.5deg)" } },
        wiggle: {
          "0%, 100%": { transform: "rotate(0) scale(1)" },
          "25%": { transform: "rotate(-7deg) scale(1.06)" },
          "50%": { transform: "rotate(6deg) scale(1.06)" },
          "75%": { transform: "rotate(-3deg) scale(1.03)" },
        },
        "page-in": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        "slide-in": { from: { opacity: "0", transform: "translateX(24px)" }, to: { opacity: "1", transform: "none" } },
        pop: { "0%": { opacity: "0", transform: "scale(.4) translateY(8px)" }, "70%": { opacity: "1", transform: "scale(1.15)" }, "100%": { transform: "scale(1)" } },
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(18px,-14px) scale(1.08)" },
          "66%": { transform: "translate(-14px,10px) scale(.95)" },
        },
        shine: { from: { transform: "translateX(-120%) skewX(-20deg)" }, to: { transform: "translateX(260%) skewX(-20deg)" } },
        bubble: { "0%": { opacity: "0", transform: "scale(.6) translateY(6px)" }, "100%": { opacity: "1", transform: "none" } },
        ping2: { "75%, 100%": { transform: "scale(2.2)", opacity: "0" } },
      },
      animation: {
        float: "float 4.5s ease-in-out infinite",
        wiggle: "wiggle .65s ease-in-out",
        "page-in": "page-in .45s cubic-bezier(.2,.8,.2,1) both",
        "slide-in": "slide-in .35s cubic-bezier(.2,.8,.2,1) both",
        pop: "pop .45s cubic-bezier(.2,.8,.2,1) both",
        blob: "blob 12s ease-in-out infinite",
        shine: "shine 3.5s ease-in-out infinite",
        bubble: "bubble .3s cubic-bezier(.2,.8,.2,1) both",
        ping2: "ping2 1.6s cubic-bezier(0,0,.2,1) infinite",
      },
    },
  },
  plugins: [],
};
