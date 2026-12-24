import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/data/site.js";

// Fills the __TOKENS__ in index.html from src/data/site.js and src/theme.css, so
// the browser title and link preview never need editing by hand.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const themeColor = () => {
  const css = readFileSync(new URL("./src/theme.css", import.meta.url), "utf8");
  const m = css.match(/--primary-deep:\s*([^;]+);/);
  return m ? m[1].trim() : "#000000";
};
const siteTokens = () => ({
  name: "site-tokens",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => html
      .replace(/__SITE_NAME__/g, esc(site.siteName))
      .replace(/__SITE_DESCRIPTION__/g, esc(site.description))
      .replace(/__SITE_MARK__/g, esc(site.mark || site.logo))
      .replace(/__THEME_COLOR__/g, esc(themeColor())),
  },
});

export default defineConfig({
  plugins: [react(), siteTokens()],
  build: { outDir: "dist", emptyOutDir: true },
});
