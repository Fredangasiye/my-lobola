import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Share previews (WhatsApp, Facebook) need absolute image links. On Vercel the
// production hostname is available at build time.
const siteUrl = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");

export default defineConfig({
  plugins: [
    react(),
    {
      name: "absolute-share-links",
      transformIndexHtml(html) {
        if (!siteUrl) return html;
        return html
          .replace(/content="\/og-image\.png"/g, `content="${siteUrl}/og-image.png"`)
          .replace("</head>", `  <meta property="og:url" content="${siteUrl}/" />\n    <link rel="canonical" href="${siteUrl}/" />\n  </head>`);
      },
    },
  ],
  root: path.resolve(__dirname, "client"),
  publicDir: path.resolve(__dirname, "client", "public"),
  resolve: {
    alias: { "@": path.resolve(__dirname, "client", "src") },
  },
  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: true,
    sourcemap: false,
  },
  server: {
    proxy: { "/api": "http://localhost:3000" },
  },
});
