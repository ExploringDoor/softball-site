// Edit kit: where a site's own changes live. On Vercel: the project's Blob store.
// On a Mac (dev-server.mjs): plain files under LOCAL_STORE_DIR, so editing can be tried without touching the live site.
// Every save writes a NEW file and never overwrites one, so Undo is publishing an older file again.
// File names start with an inverted clock so the newest version always lists first.
import fs from "node:fs/promises";
import path from "node:path";

const LOCAL_DIR = process.env.LOCAL_STORE_DIR || "";
const useLocal = () => !!LOCAL_DIR;
export const configured = () => useLocal() || !!process.env.BLOB_READ_WRITE_TOKEN;

const PREFIX = process.env.CONTENT_PREFIX || "site/";
const VER = `${PREFIX}v/`;
const TOP = 9999999999999;
async function blob() { return import("@vercel/blob"); }

async function putFile(name, body, contentType) {
  if (useLocal()) {
    const f = path.join(LOCAL_DIR, name);
    await fs.mkdir(path.dirname(f), { recursive: true });
    await fs.writeFile(f, body);
    return { url: `/_store/${name}` };
  }
  const { put } = await blob();
  const r = await put(name, body, { access: "public", addRandomSuffix: false, contentType });
  return { url: r.url };
}
async function listVersions(limit) {
  if (useLocal()) {
    let names = [];
    try { names = await fs.readdir(path.join(LOCAL_DIR, VER)); } catch { return []; }
    return names.filter((n) => n.endsWith(".json")).sort().slice(0, limit).map((n) => ({ name: n, local: path.join(LOCAL_DIR, VER, n) }));
  }
  const { list } = await blob();
  const r = await list({ prefix: VER, limit });
  return r.blobs.map((b) => ({ name: b.pathname.slice(VER.length), url: b.url })).sort((a, b) => a.name.localeCompare(b.name)).slice(0, limit);
}
async function readVersion(v) {
  if (v.local) return JSON.parse(await fs.readFile(v.local, "utf8"));
  const r = await fetch(v.url, { cache: "no-store" });
  if (!r.ok) throw new Error("read_failed");
  return r.json();
}
const idOf = (name) => name.replace(/\.json$/, "");

export const EMPTY = () => ({ v: 1, data: {}, text: {}, img: {} });

export async function latest() {
  const vs = await listVersions(1);
  if (!vs.length) return { content: EMPTY(), id: null, at: null };
  const doc = await readVersion(vs[0]);
  return { content: shape(doc), id: idOf(vs[0].name), at: doc.at || null };
}
export async function history(n = 25) {
  const vs = await listVersions(n);
  return Promise.all(vs.map(async (v) => {
    try { const d = await readVersion(v); return { id: idOf(v.name), at: d.at, note: d.note || "" }; }
    catch { return { id: idOf(v.name), at: "", note: "" }; }
  }));
}
export async function byId(id) {
  const vs = await listVersions(200);
  const v = vs.find((x) => idOf(x.name) === id);
  return v ? shape(await readVersion(v)) : null;
}
// afterId: the version this save was made from. The new one is always stamped later than it.
export async function publish(content, note, afterId) {
  const prev = afterId ? TOP - Number(String(afterId).split("-")[0]) : 0;
  const t = Math.max(Date.now(), Number.isFinite(prev) ? prev + 1 : 0);
  const name = `${String(TOP - t).padStart(13, "0")}-${Math.random().toString(36).slice(2, 8)}.json`;
  const doc = { ...shape(content), note: String(note || "").slice(0, 160), at: new Date(t).toISOString() };
  const body = JSON.stringify(doc);
  if (body.length > 600 * 1024) { const e = new Error("too_big"); e.code = 413; throw e; }
  await putFile(`${VER}${name}`, body, "application/json");
  return { content: doc, id: idOf(name), at: doc.at };
}

// ---- pictures ----
const FILE_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const fileExt = (type) => FILE_TYPES[String(type || "")] || "";
export async function saveFile(type, buf) {
  const name = `${PREFIX}files/p-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.${fileExt(type)}`;
  return putFile(name, buf, type);
}

// ---- only plain words and our own picture addresses are ever stored ----
const words = (v, n) => (typeof v === "string" ? v.replace(/[<>\u0000-\u001f-]/g, "").replace(/\s+/g, " ").trim().slice(0, n) : "");
const okUrl = (u) => (typeof u === "string" && /^(https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/|\/_store\/)[A-Za-z0-9._\/-]{1,300}$/.test(u) ? u : "");
export function shape(c) {
  c = c && typeof c === "object" && !Array.isArray(c) ? c : {};
  const map = (m) => Object.entries(m && typeof m === "object" && !Array.isArray(m) ? m : {}).slice(0, 4000);
  const data = {}, text = {}, img = {};
  // data: for sites drawn from one data file (see the D-1 Elite site). "Root.path.to.value" -> words or a list of lines.
  for (const [k, v] of map(c.data)) {
    if (!/^[A-Za-z0-9]{1,20}(\.[A-Za-z0-9#_-]{1,60}){1,8}$/.test(k)) continue;
    if (Array.isArray(v)) data[k] = v.slice(0, 60).map((x) => words(x, 200)).filter(Boolean);
    else { const s = words(v, 3000); if (s) data[k] = s; }
  }
  // text: "page.hash of the original words" -> the new words
  for (const [k, v] of map(c.text)) {
    if (!/^[a-z0-9_-]{1,40}\.[a-z0-9]{1,16}$/.test(k)) continue;
    const s = words(v, 3000); if (s) text[k] = s;
  }
  // img: "hash of the original picture address" -> the new picture's address
  for (const [k, v] of map(c.img)) {
    if (!/^[a-z0-9]{1,16}$/.test(k)) continue;
    const u = okUrl(v); if (u) img[k] = u;
  }
  return { v: 1, data, text, img };
}
