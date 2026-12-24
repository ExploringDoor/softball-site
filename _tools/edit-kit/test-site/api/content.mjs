// Edit kit: /api/content, the words and pictures a client changes right on the page.
// POST (header x-admin-key = ADMIN_PASSWORD), body { action, ... }
//   check                            is the password right
//   get                              the newest saved changes, never from a cache
//   save   { data, text, img, page } changes made on a page. Merged into what is saved, on the server,
//                                    so a stale phone screen can never wipe out another change.
//   upload { type, data }            one picture (base64) -> { url }
//   history                          the last saves
//   undo   { id? }                   put back the save before the newest (or a chosen one)
import * as store from "./_store.mjs";

const MAX_UPLOAD = 3.2 * 1024 * 1024;

function ctEq(a, b) {
  a = String(a || ""); b = String(b || "");
  if (!a || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!store.configured() || !process.env.ADMIN_PASSWORD) return res.status(503).json({ error: "not_set_up" });
  if (!ctEq(req.headers["x-admin-key"] || "", process.env.ADMIN_PASSWORD)) {
    await new Promise((r) => setTimeout(r, 900));
    return res.status(401).json({ error: "wrong_password" });
  }
  const b = req.body && typeof req.body === "object" ? req.body : {};
  try {
    switch (b.action) {
      case "check": return res.status(200).json({ ok: true });
      case "get": { const cur = await store.latest(); return res.status(200).json({ content: cur.content, id: cur.id, at: cur.at }); }
      case "save": {
        const inc = store.shape({ data: b.data, text: b.text, img: b.img });
        if (!Object.keys(inc.data).length && !Object.keys(inc.text).length && !Object.keys(inc.img).length) return res.status(200).json({ same: true });
        const page = String(b.page || "a page").replace(/[^a-z0-9 _-]/gi, "").slice(0, 40);
        const cur = await store.latest();
        const next = structuredClone(cur.content);
        Object.assign(next.data, inc.data); Object.assign(next.text, inc.text); Object.assign(next.img, inc.img);
        const what = Object.keys(inc.img).length ? (Object.keys(inc.text).length || Object.keys(inc.data).length ? "words and pictures" : "pictures") : "words";
        return res.status(200).json(await store.publish(next, `Changed ${what} on the ${page} page`, cur.id));
      }
      case "upload": {
        if (!store.fileExt(b.type)) return res.status(400).json({ error: "bad_type" });
        const data = String(b.data || "").replace(/^data:[^,]*,/, "");
        if (!/^[A-Za-z0-9+/=]+$/.test(data)) return res.status(400).json({ error: "bad_data" });
        const buf = Buffer.from(data, "base64");
        if (!buf.length || buf.length > MAX_UPLOAD) return res.status(413).json({ error: "too_big" });
        const r = await store.saveFile(b.type, buf);
        return res.status(200).json({ url: r.url });
      }
      case "history": return res.status(200).json({ versions: await store.history(25) });
      case "undo": {
        const vs = await store.history(25);
        if (!vs.length) return res.status(404).json({ error: "nothing_to_undo" });
        const id = b.id ? String(b.id) : (vs[1] && vs[1].id);
        // Undoing the very first save goes back to the site as it was built.
        if (!id) return res.status(200).json(await store.publish(store.EMPTY(), "Undid the last change", vs[0].id));
        if (!/^\d{13}-[a-z0-9]{1,10}$/.test(id)) return res.status(404).json({ error: "nothing_to_undo" });
        const old = await store.byId(id);
        if (!old) return res.status(404).json({ error: "nothing_to_undo" });
        return res.status(200).json(await store.publish(old, b.id ? "Went back to an earlier time" : "Undid the last change", vs[0].id));
      }
      default: return res.status(400).json({ error: "bad_action" });
    }
  } catch (e) {
    return res.status(e && e.code === 413 ? 413 : 502).json({ error: e && e.code === 413 ? "too_big" : "save_failed" });
  }
}
