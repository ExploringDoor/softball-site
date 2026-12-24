// /api/live : the club's saved changes as one small script, loaded by every page before it draws.
// Cached for a few seconds at the edge. If anything goes wrong the page simply draws as it was built.
import * as store from "./_store.js";

export default async function handler(req, res) {
  res.setHeader("Content-Type", "text/javascript; charset=utf-8");
  let doc = null;
  try {
    if (store.configured()) {
      const cur = await store.latest();
      if (cur.id) doc = { data: cur.content.data, text: cur.content.text, img: cur.content.img, at: cur.at };
    }
    // The browser always asks again. Only Vercel's edge keeps a copy, for a few seconds.
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    // A stale copy is handed out while a fresh one is fetched, so no visitor waits on this.
    // js/edit.js asks for this file right after every save, which is what refreshes the copy.
    res.setHeader("Vercel-CDN-Cache-Control", "max-age=5, stale-while-revalidate=600");
  } catch {
    res.setHeader("Cache-Control", "no-store");
  }
  res.status(200).send("window.D1LIVE=" + JSON.stringify(doc).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, "") + ";");
}
