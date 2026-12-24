// Edit kit: /api/live, the saved changes as one small script, loaded by every page.
// If anything goes wrong the page simply shows as it was built.
import * as store from "./_store.mjs";

export default async function handler(req, res) {
  res.setHeader("Content-Type", "text/javascript; charset=utf-8");
  let doc = null;
  try {
    if (store.configured()) {
      const cur = await store.latest();
      if (cur.id) doc = { data: cur.content.data, text: cur.content.text, img: cur.content.img, at: cur.at };
    }
    // The browser always asks again. Only Vercel's edge keeps a copy: a stale one is handed out while a fresh
    // one is fetched, so no visitor waits on this. The editor asks for this file right after every save.
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    res.setHeader("Vercel-CDN-Cache-Control", "max-age=5, stale-while-revalidate=600");
  } catch {
    res.setHeader("Cache-Control", "no-store");
  }
  res.status(200).send("window.EKLIVE=" + JSON.stringify(doc).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, "") + ";");
}
