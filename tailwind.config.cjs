/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#f0f7f2", 100: "#dcefe1", 600: "#1f7a43", 700: "#17633a", 800: "#134f2f", 900: "#0f3d25" },
        ochre: { 50: "#fdf7ec", 100: "#faecd0", 200: "#f3d7a3", 400: "#e6a13a", 500: "#d98a1c", 600: "#b86e12", 800: "#7a4708" },
        cream: "#fffaf2",
        clay: "#8a4b2a",
      },
      keyframes: {
        bob: { "0%, 100%": { transform: "translateY(0) rotate(-2deg)" }, "50%": { transform: "translateY(-6px) rotate(2deg)" } },
        wiggle: {
          "0%, 100%": { transform: "rotate(0) scale(1)" },
          "25%": { transform: "rotate(-10deg) scale(1.08)" },
          "50%": { transform: "rotate(8deg) scale(1.08)" },
          "75%": { transform: "rotate(-5deg) scale(1.04)" },
        },
      },
      animation: { bob: "bob 3s ease-in-out infinite", wiggle: "wiggle 0.6s ease-in-out" },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
