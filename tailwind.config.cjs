/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#f0f7f2", 100: "#dcefe1", 600: "#1f7a43", 700: "#17633a", 800: "#134f2f", 900: "#0f3d25" },
        ochre: { 50: "#fdf7ec", 100: "#faecd0", 400: "#e6a13a", 500: "#d98a1c", 600: "#b86e12" },
        cream: "#fffaf2",
        clay: "#8a4b2a",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
