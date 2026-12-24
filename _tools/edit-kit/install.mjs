#!/usr/bin/env node
// Edit kit installer.   node install.mjs <site folder> --name "Site Name" [--home index.html] [--check]
// Puts the kit into a static site that is (or will be) its own Vercel project, with the site folder as the project root.
//   copies   ek/edit-kit.js, ek/edit-kit.css, edit.html, api/content.mjs, api/live.mjs, api/_store.mjs, dev-server.mjs
//   edits    every .html page: a css link and the /api/live script in <head>, the kit script before </body>
//   writes   package.json (adds @vercel/blob) and .vercelignore lines
// Safe to run again: it updates the kit files and skips pages that already have the tags.
// --check only reports what it would do.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KIT = path.join(path.dirname(fileURLToPath(import.meta.url)), "kit");
const VERSION = "1";
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : ""; };
const site = args[0] && !args[0].startsWith("--") ? path.resolve(args[0]) : "";
const check = args.includes("--check");
if (!site || !fs.existsSync(site)) { console.error("usage: node install.mjs <site folder> --name \"Site Name\" [--home index.html] [--check]"); process.exit(1); }
const name = flag("--name") || path.basename(site);
const home = flag("--home") || "index.html";
const say = (s) => console.log((check ? "[check] " : "") + s);

// 0. things that mean this site needs a person to look first
const warn = [];
if (fs.existsSync(path.join(site, "api", "content.js")) || fs.existsSync(path.join(site, "api", "live.js"))) warn.push("api/content.js or api/live.js already exists (an older hand-built editor?). The kit's .mjs files would answer on the same addresses.");
if (fs.existsSync(path.join(site, "next.config.js")) || fs.existsSync(path.join(site, "next.config.mjs"))) warn.push("This looks like a Next.js app. The kit is for plain static sites.");
if (fs.existsSync(path.join(site, "vercel.json"))) {
  const vj = fs.readFileSync(path.join(site, "vercel.json"), "utf8");
  if (/"outputDirectory"/.test(vj)) warn.push("vercel.json has an outputDirectory. Install into the folder that is served, and keep api/ and package.json at the project root.");
  if (/"rewrites"|"routes"/.test(vj)) warn.push("vercel.json has rewrites or routes. Check that /api/content, /api/live and /edit.html are not caught by them.");
}
if (fs.existsSync(path.join(site, "edit.html")) && !/data-ek="signin"/.test(fs.readFileSync(path.join(site, "edit.html"), "utf8"))) warn.push("edit.html already exists and is not the kit's. It would be overwritten.");
warn.forEach((w) => console.log("WARNING: " + w));
if (warn.length && !args.includes("--force")) { console.log("Stopped. Fix the warnings, or run again with --force if they are fine."); process.exit(check ? 0 : 2); }

// 1. kit files
const copy = (from, to, fill) => {
  let body = fs.readFileSync(path.join(KIT, from));
  if (fill) body = Buffer.from(String(body).replaceAll("__SITE_NAME__", name.replace(/[<>&"]/g, "")).replaceAll("__HOME__", home));
  say("write " + to);
  if (check) return;
  fs.mkdirSync(path.dirname(path.join(site, to)), { recursive: true });
  fs.writeFileSync(path.join(site, to), body);
};
["ek/edit-kit.js", "ek/edit-kit.css", "api/content.mjs", "api/live.mjs", "api/_store.mjs", "dev-server.mjs"].forEach((f) => copy(f, f));
copy("edit.html", "edit.html", true);

// 2. every page
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || ["node_modules", "api", "ek", "_shots", "_tools"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.html?$/i.test(e.name) && p !== path.join(site, "edit.html")) pages.push(p);
  }
})(site);
let done = 0, skipped = 0, odd = [];
for (const p of pages) {
  let h = fs.readFileSync(p, "utf8");
  const rel = path.relative(path.dirname(p), site).split(path.sep).join("/");
  const base = rel ? rel + "/" : "";
  if (h.includes("ek/edit-kit.js")) {
    const h2 = h.replace(/(ek\/edit-kit\.(?:js|css))\?v=\d+/g, "$1?v=" + VERSION);
    if (h2 !== h && !check) fs.writeFileSync(p, h2);
    skipped++; continue;
  }
  if (!/<\/head>/i.test(h) || !/<\/body>/i.test(h)) { odd.push(path.relative(site, p)); continue; }
  h = h.replace(/<\/head>/i, `<link rel="stylesheet" href="${base}ek/edit-kit.css?v=${VERSION}">\n<script src="/api/live"></script>\n</head>`);
  const i = h.toLowerCase().lastIndexOf("</body>");
  h = h.slice(0, i) + `<script src="${base}ek/edit-kit.js?v=${VERSION}"></script>\n` + h.slice(i);
  if (!check) fs.writeFileSync(p, h);
  done++;
}
say(`pages: ${done} tagged, ${skipped} already had the kit` + (odd.length ? `, ${odd.length} skipped for having no </head> or </body>: ${odd.join(", ")}` : ""));

// 3. package.json and .vercelignore
const pj = path.join(site, "package.json");
let pkg = fs.existsSync(pj) ? JSON.parse(fs.readFileSync(pj, "utf8")) : { name: path.basename(site).toLowerCase().replace(/[^a-z0-9-]/g, "-"), private: true, version: "1.0.0", engines: { node: "22.x" } };
pkg.dependencies = Object.assign({}, pkg.dependencies, { "@vercel/blob": (pkg.dependencies && pkg.dependencies["@vercel/blob"]) || "^2.9.0" });
say("write package.json (adds @vercel/blob)");
if (!check) fs.writeFileSync(pj, JSON.stringify(pkg, null, 2) + "\n");
const vi = path.join(site, ".vercelignore");
const have = fs.existsSync(vi) ? fs.readFileSync(vi, "utf8").split("\n") : [];
const want = ["dev-server.mjs", ".local-store", ".env*"].filter((l) => !have.includes(l));
if (want.length) { say("add to .vercelignore: " + want.join(", ")); if (!check) fs.writeFileSync(vi, have.filter(Boolean).concat(want).join("\n") + "\n"); }

console.log(check ? "Nothing was changed." : "Installed. Next: test with  node dev-server.mjs  (password: test), then follow README.md for the Vercel steps.");
