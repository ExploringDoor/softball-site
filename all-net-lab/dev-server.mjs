// Runs the site on this Mac for trying things out: node dev-server.mjs
// Saves go to .local-store/ (never to the live site). Password while testing: "test".
// This file is not deployed (see .vercelignore).
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
process.env.LOCAL_STORE_DIR ||= path.join(ROOT, ".local-store");
process.env.ADMIN_PASSWORD ||= "test";
const PORT = Number(process.env.PORT || 4341);

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".ics": "text/calendar", ".webmanifest": "application/manifest+json" };

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    let p = decodeURIComponent(url.pathname);
    if (p.startsWith("/api/")) {
      const name = p.slice(5).replace(/[^a-z0-9-]/g, "");
      const mod = await import(`./api/${name}.js?t=${Date.now()}`);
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
      const sf = path.join(process.env.LOCAL_STORE_DIR, path.normalize(p.slice(8)));
      if (!sf.startsWith(process.env.LOCAL_STORE_DIR)) throw new Error("no");
      const sb = await fs.readFile(sf);
      res.writeHead(200, { "Content-Type": TYPES[path.extname(sf).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
      return res.end(sb);
    }
    if (p.endsWith("/")) p += "index.html";
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || /\/(\.local-store|api|node_modules)\//.test(f)) throw new Error("no");
    const buf = await fs.readFile(f);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(buf);
  } catch (e) {
    res.statusCode = 404; res.end("not found");
  }
}).listen(PORT, () => console.log(`All Net Shooting Lab site running at http://localhost:${PORT}  (sign in: /edit.html, password: test)`));
