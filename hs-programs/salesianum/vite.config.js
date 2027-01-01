import { readFileSync, existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site, grounds } from "./src/data/site.js";

// Fills the __TOKENS__ in index.html from src/data/site.js and src/theme.css, so the
// browser title, the link preview and the color of the phone's top bar never need
// editing by hand.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const here = (path) => new URL(path, import.meta.url);

// The color of the top bar: the background of the ground it stands on (grounds.mast).
const themeColor = () => {
  const css = readFileSync(here("./src/theme.css"), "utf8");
  const token = (name) => { const m = css.match(new RegExp(`--${name}:\\s*([^;]+);`)); return m ? m[1].trim() : ""; };
  const value = token(grounds.mast === "band" ? "primary-deep" : grounds.mast);
  return value.replace(/^var\(--([\w-]+)\)$/, (_, name) => token(name)) || "black";
};
// A link preview needs the full address of the picture, so the site has to know where it lives.
const siteUrl = () => {
  const host = String(site.host || "").replace(/^https?:\/\//, "").replace(/\/+$/, "");
  if (!host) console.warn("\n  site.host is empty in src/data/site.js: the link preview will have no picture.\n");
  if (!existsSync(here("./public/og.jpg"))) console.warn("\n  public/og.jpg is missing: the link preview will have no picture.\n");
  return host ? `https://${host}` : "";
};
const siteTokens = () => ({
  name: "site-tokens",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => html
      .replace(/__SITE_NAME__/g, esc(site.siteName))
      .replace(/__SITE_DESCRIPTION__/g, esc(site.description))
      .replace(/__SITE_MARK__/g, esc(site.mark || site.logo))
      .replace(/__SITE_URL__/g, esc(siteUrl()))
      .replace(/__THEME_COLOR__/g, esc(themeColor())),
  },
});

export default defineConfig({
  plugins: [react(), siteTokens()],
  build: { outDir: "dist", emptyOutDir: true },
});
