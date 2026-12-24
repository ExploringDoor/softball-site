// Edit kit: runs a site on this Mac for trying things out.   node dev-server.mjs [port]
// Saves and pictures go to .local-store/ (never to the live site). Password while testing: "test".
// This file is not deployed (keep it in .vercelignore).
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(ROOT, process.env.SITE_DIR || ".");
process.env.LOCAL_STORE_DIR ||= path.join(ROOT, ".local-store");
process.env.ADMIN_PASSWORD ||= "test";
const PORT = Number(process.argv[2] || process.env.PORT || 4350);

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml", ".ico": "image/x-icon",
  ".ics": "text/calendar", ".pdf": "application/pdf", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2" };
async function send(res, f) {
  const buf = await fs.readFile(f);
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
  res.end(buf);
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    let p = decodeURIComponent(url.pathname);
    if (p.startsWith("/api/")) {
      const name = p.slice(5).replace(/[^a-z0-9-]/g, "");
      const mod = await import(`${path.join(ROOT, "api", name)}.mjs?t=${Date.now()}`);
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const raw = Buffer.concat(chunks).toString("utf8");
      try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
      res.status = (c) => { res.statusCode = c; return res; };
      res.json = (o) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
      res.send = (s) => res.end(s);
      return await mod.default(req, res);
    }
    if (p.startsWith("/_store/")) {
      const f = path.join(process.env.LOCAL_STORE_DIR, path.normalize(p.slice(8)));
      if (!f.startsWith(process.env.LOCAL_STORE_DIR)) throw new Error("no");
      return await send(res, f);
    }
    if (p.endsWith("/")) p += "index.html";
    let f = path.join(SITE, path.normalize(p));
    if (!f.startsWith(SITE) || /\/(\.local-store|api|node_modules)\//.test(f)) throw new Error("no");
    try { if ((await fs.stat(f)).isDirectory()) throw 0; } catch { if (!path.extname(f)) f += ".html"; }
    return await send(res, f);
  } catch (e) {
    res.statusCode = 404; res.end("not found");
  }
}).listen(PORT, () => console.log(`Site running at http://localhost:${PORT}  (sign in: /edit.html, password: test)`));
