// PAGE AUDIT. Walks every page that is switched on and lists only what is wrong.
//
// With the dev server running, in the browser tool:
//   await import("/tools/audit.js?" + Date.now()); await window.__audit()
// or paste this whole file, then run window.__audit(). Do it at 375 x 812 and at 1280 x 800,
// and once with the phone on its side, 812 x 375. Reload the page after changing the size.
// It needs window.__site, which App.jsx makes in development only.
//
//   __audit({ only: ["/roster"] })            these pages
//   __audit({ skip: ["leftover words"] })     without these kinds
//   __audit({ data: false })                  without the data check
//
// Returns [{ page, kind, detail }]. The same problem on several pages is one line. The
// last lines are not problems: text that lies over a photo (look at it yourself) and
// the height of every page, tallest first.
//
// It does not see: colors while a finger or a mouse is on something, the open photo viewer,
// forms after a tap, a face behind words. Those need a person.
(() => {
  // Errors are collected from the moment this file loads.
  const errors = [];
  let now = location.pathname;
  const note = (words) => errors.push({ page: now, words: String(words).replace(/\s+/g, " ").slice(0, 220) });
  addEventListener("error", (e) => { if (e.message) note(e.message); });
  addEventListener("unhandledrejection", (e) => note(e.reason && e.reason.message ? e.reason.message : e.reason));
  if (!console.error.audited) {
    const real = console.error;
    console.error = (...a) => { (window.__auditNote || note)(a.map((x) => (x && x.message ? x.message : x)).join(" ")); real(...a); };
    console.error.audited = true;
  }
  window.__auditNote = note;

  // A timer can run once a second in a tab nobody looks at, a message never waits.
  const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
  const until = async (test, ms) => { const end = performance.now() + ms; while (!test() && performance.now() < end) await tick(); return test(); };

  // ─── Colors ────────────────────────────────────────────────
  const seen = new Map();
  const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (color) => {
    if (seen.has(color)) return seen.get(color);
    let m = color.match(/^rgba?\(([^)]+)\)$/), v;
    if (m) { const n = m[1].split(/[\s,/]+/).map(parseFloat); v = [n[0], n[1], n[2], n[3] ?? 1]; }
    else if ((m = color.match(/^color\(srgb ([^)]+)\)$/))) { const n = m[1].split(/[\s/]+/).map(parseFloat); v = [n[0] * 255, n[1] * 255, n[2] * 255, n[3] ?? 1]; }
    else { pen.clearRect(0, 0, 1, 1); pen.fillStyle = color; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; v = [d[0], d[1], d[2], d[3] / 255]; }
    seen.set(color, v);
    return v;
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  const light = (c) => { const [r, g, b] = c.map((x) => { const s = x / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = (c) => "#" + c.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
  const stops = (image) => (image.match(/rgba?\([^)]+\)|color\([^)]+\)/g) || []).map(rgba);

  // ─── Reading the page ──────────────────────────────────────
  let styles = new Map();
  const css = (el) => { if (!styles.has(el)) styles.set(el, getComputedStyle(el)); return styles.get(el); };
  const name = (el) => {
    const own = (e) => e.tagName.toLowerCase() + [...e.classList].slice(0, 3).map((c) => "." + c).join("");
    const up = el.parentElement && el.parentElement.closest("[class]");
    return `${up && up.tagName !== "MAIN" ? own(up) + " " : ""}${own(el)}`;
  };
  const quote = (s) => `"${s.replace(/\s+/g, " ").trim().slice(0, 46)}"`;
  const file = (src) => (/^data:/.test(src) ? "a picture written into the page" : src.replace(location.origin, "").replace(/\?.*$/, ""));
  const shown = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && css(el).visibility !== "hidden"; };
  const ancestors = function* (el) { for (let e = el; e && e.nodeType === 1; e = e.parentElement) yield e; };

  // Every piece of visible text: { el, text, box }.
  function texts(scope) {
    const out = [], walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const el = n.parentElement, text = n.data.trim();
      if (!text || !el || el.closest("script, style, option, svg, noscript") || !shown(el)) continue;
      range.selectNodeContents(n);
      const box = range.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) out.push({ el, text, box, lines: [...range.getClientRects()] });
    }
    return out;
  }

  // What a text stands on: { photo: true }, or every color its ground can have.
  function ground(el, box, photos) {
    const layers = [];
    const cx = (box.left + box.right) / 2, cy = (box.top + box.bottom) / 2;
    for (const e of ancestors(el)) {
      const c = css(e);
      for (const p of ["::after", "::before"]) {
        const q = getComputedStyle(e, p);
        if (q.content === "none" || q.position !== "absolute") continue;
        if (parseFloat(q.width) < e.clientWidth * 0.9 || parseFloat(q.height) < e.clientHeight * 0.9) continue;
        if (/url\(/.test(q.backgroundImage) && q.opacity > 0.3) return { photo: true };
        for (const s of [q.backgroundColor, ...(q.backgroundImage.match(/rgba?\([^)]+\)|color\([^)]+\)/g) || [])].map(rgba)) if (s[3] * q.opacity > 0.12) layers.push([[s[0], s[1], s[2], s[3] * q.opacity]]);
      }
      if (/url\(/.test(c.backgroundImage)) return { photo: true };
      // A small drawn mark (the arrow of a select) is not what the text stands on.
      if (c.backgroundImage !== "none" && !(/^[\d.]+px/.test(c.backgroundSize) && parseFloat(c.backgroundSize) < e.clientWidth / 3)) layers.push(stops(c.backgroundImage));
      const bg = rgba(c.backgroundColor);
      if (bg[3] > 0) layers.push([bg]);
      // A picture inside this box, under the text, not inside a solid box of its own.
      if (photos.some((p) => e.contains(p.el) && !p.el.contains(el) && cx > p.box.left && cx < p.box.right && cy > p.box.top && cy < p.box.bottom)) return { photo: true };
      if (bg[3] > 0.98) break;
    }
    let colors = [[255, 255, 255, 1]];
    for (const layer of layers.reverse()) if (layer.length) colors = layer.flatMap((top) => colors.map((c) => over(top, c))).slice(0, 12);
    return { colors };
  }

  // ─── The checks ────────────────────────────────────────────
  // Fills that must be seen as a shape: a black button on a black page is no button.
  const FILLS = ".btn, .filter button.on, .banner.k1, .banner.k2 .banner-in, .face-in, .number-tile, .date-cal, .marquee, .jersey-big, .jersey-pick button.on";
  const files = new Map(); // address of a file: does it exist
  const exists = async (url) => {
    if (!files.has(url)) files.set(url, fetch(url, { method: "HEAD" }).then((r) => r.ok && !/text\/html/.test(r.headers.get("content-type") || ""), () => false));
    return files.get(url);
  };

  async function check(scope, add, on, { hero, madeUp, wanted = [] } = {}) {
    const W = innerWidth, all = [...scope.querySelectorAll("*")].filter((e) => !(e instanceof SVGElement) || e.tagName === "svg");

    // Sideways scroll, and what causes it.
    const holds = (e) => { for (const a of ancestors(e.parentElement)) { if (a.id === "root") return false; if (css(a).overflowX !== "visible") return true; } return false; };
    let worst = null;
    for (const e of all) {
      const r = e.getBoundingClientRect();
      if (r.width && (r.right > W + 1 || r.left < -1) && !holds(e) && shown(e)) { const out = Math.max(r.right - W, -r.left); if (!worst || out >= worst.out) worst = { e, out }; }
      if (e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(css(e).overflowX) && e.clientWidth && !e.matches("input, textarea, select")) add("scrolls sideways inside", `${name(e)}: ${e.scrollWidth} wide in ${e.clientWidth}`);
    }
    if (worst || document.documentElement.scrollWidth > W) add("sideways scroll", worst ? `${name(worst.e)} sticks out ${Math.round(worst.out)}px` : `the page is ${document.documentElement.scrollWidth} wide`);

    // Pictures.
    const photos = [];
    const crop = (src, vector, w, h, nw, nh, fit, most) => {
      const s = fit === "contain" || fit === "scale-down" ? Math.min(w / nw, h / nh) : Math.max(w / nw, h / nh);
      const size = `drawn ${Math.round(w)} x ${Math.round(h)}, the file is ${nw} x ${nh}`;
      if (!vector && s > 1.3) add("picture too small", `${src}: ${size}`);
      if (fit === "fill" && Math.abs((w / h) / (nw / nh) - 1) > 0.03) add("picture stretched", `${src}: ${size}`);
      if (fit === "cover") { const hidden = 1 - (w * h) / (nw * s * nh * s); if (hidden > most) add("picture cropped hard", `${src}: ${Math.round(hidden * 100)}% of it is hidden, ${size}`); }
    };
    for (const img of scope.querySelectorAll("img")) {
      const src = file(img.currentSrc || img.src), vector = /\.svg|image\/svg/.test(img.currentSrc || img.src);
      if (!img.complete || !img.naturalWidth) { add("broken picture", `${src || "no src"} in ${name(img)}`); continue; }
      if (!shown(img)) continue;
      const c = css(img), w = img.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), h = img.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom);
      // A hero sets the tone and holds faces up to its edges: a fifth of it may be cut, no more.
      if (w > 0 && h > 0) crop(src, vector, w, h, img.naturalWidth, img.naturalHeight, c.objectFit, hero && hero.contains(img) ? 0.2 : 0.45);
      const says = [Number(img.getAttribute("width")), Number(img.getAttribute("height"))];
      if (says[0] && says[1] && Math.abs(says[0] / says[1] / (img.naturalWidth / img.naturalHeight) - 1) > 0.03) add("wrong w and h", `${src} is ${img.naturalWidth} x ${img.naturalHeight}, the data says ${says.join(" x ")}`);
      const box = img.getBoundingClientRect();
      if (box.width > 80 && box.height > 60) photos.push({ el: img, box });
      if (img.getAttribute("alt") == null) add("no alt", src);
    }
    for (const e of all) for (const [, url] of css(e).backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)) if (!/^data:/.test(url) && !(await exists(url))) add("broken picture", `${file(url)} behind ${name(e)}`);

    // Text.
    const T = texts(scope);
    const words = T.map((t) => t.text).join("\n") + "\n" + [...scope.querySelectorAll("[alt], [aria-label]")].map((e) => `${e.getAttribute("alt") || ""} ${e.getAttribute("aria-label") || ""}`).join("\n");
    for (const m of words.matchAll(/.{0,24}(\bundefined\b|\bNaN\b|\bnull\b|\[object Object\]|Invalid Date).{0,24}/g)) add("broken text", quote(m[0]));
    for (const m of words.matchAll(/.{0,24}([\u2012-\u2015]|\S - \S).{0,24}/g)) add("dash", quote(m[0]));
    for (const m of words.matchAll(/.{0,24}(\p{Emoji_Presentation}|\uFE0F|[\u2190-\u21FF\u2600-\u27BF]).{0,24}/gu)) add("emoji or symbol", quote(m[0]));
    if (madeUp) for (const w of new Set(T.filter((t) => !t.el.closest(".statspage, .sample-player")).flatMap((t) => madeUp(t.text)))) add("leftover words", quote(w));

    // A long word that had to break in the middle: the box is too narrow for it. A break
    // the data allows with a soft hyphen (\u00AD) is fine: the hyphen itself is not counted.
    const range = document.createRange();
    for (const t of T) {
      if (t.lines.length < 2 || !/anywhere|break-word/.test(css(t.el).overflowWrap + css(t.el).wordBreak)) continue;
      const node = [...t.el.childNodes].find((n) => n.nodeType === 3 && n.data.trim() === t.text);
      for (const m of node ? node.data.matchAll(/[\p{L}\p{N}'’]{4,}/gu) : []) {
        range.setStart(node, m.index + (node.data[m.index - 1] === "\u00AD" ? 1 : 0)); range.setEnd(node, m.index + m[0].length);
        const tops = [...range.getClientRects()].map((r) => Math.round(r.top));
        if (new Set(tops).size > 1) add("word broken", `${quote(m[0])} in ${name(t.el)}`, m[0] + name(t.el));
      }
    }

    const quiet = (el) => el.closest("[aria-hidden=true]");
    // Wider than its own box: a long number or word in a narrow column.
    for (const el of new Set(T.map((t) => t.el))) if (el.clientWidth && el.scrollWidth > el.clientWidth + 2 && css(el).overflowX === "visible" && !quiet(el)) add("text spills out", `${quote(el.textContent)} is ${el.scrollWidth - el.clientWidth}px wider than ${name(el)}`, name(el));
    for (const t of T) {
      const size = parseFloat(css(t.el).fontSize), slack = size * 0.4;
      // Cut off by a box that hides what does not fit.
      if (!quiet(t.el)) for (const a of ancestors(t.el)) {
        const c = css(a);
        if (a.id === "root" || /auto|scroll/.test(c.overflowX + c.overflowY)) break;
        if (c.overflowX === "visible" && c.overflowY === "visible") continue;
        const r = a.getBoundingClientRect();
        if (t.box.right > r.right + 2 || t.box.left < r.left - 2 || t.box.bottom > r.bottom + slack || t.box.top < r.top - slack) { add("text cut off", `${quote(t.text)} by ${name(a)}`, name(a)); break; }
      }
      // Bigger than the box it is drawn in: a button, a tile, anything with a fill or a border.
      for (const a of ancestors(t.el)) {
        const c = css(a);
        if (/auto|scroll/.test(c.overflowX + c.overflowY)) break;
        if (c.display === "inline" || c.display === "contents" || c.overflowX !== "visible") continue;
        if (!(rgba(c.backgroundColor)[3] > 0 || c.backgroundImage !== "none" || (parseFloat(c.borderLeftWidth) > 0 && parseFloat(c.borderRightWidth) > 0))) continue;
        const r = a.getBoundingClientRect();
        if (a.tagName !== "BODY" && (t.box.right > r.right + 2 || t.box.left < r.left - 2 || t.box.bottom > r.bottom + slack || t.box.top < r.top - slack)) add("text spills out", `${quote(t.text)} out of ${name(a)}`, name(a));
        break;
      }
    }
    // Text on top of other text. Boxes are shrunk first: tight lines may touch.
    const lines = T.filter((t) => !quiet(t.el)).flatMap((t) => t.lines.map((r) => ({ t, l: r.left + 1, r: r.right - 1, y1: r.top + r.height * 0.24, y2: r.bottom - r.height * 0.24 }))).filter((x) => x.r > x.l).sort((a, b) => a.y1 - b.y1);
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length && lines[j].y1 < lines[i].y2; j++) {
      const a = lines[i], b = lines[j];
      if (a.t.el !== b.t.el && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 3) add("text on text", `${quote(a.t.text)} and ${quote(b.t.text)}`, name(a.t.el) + name(b.t.el));
    }

    // Contrast.
    const fields = [...scope.querySelectorAll("input:not([type=checkbox]):not([type=radio]), select, textarea")].filter(shown).map((el) => ({ el, text: el.value || el.placeholder || el.tagName, box: el.getBoundingClientRect() }));
    for (const t of [...T, ...fields]) {
      if (t.el.closest(":disabled, [aria-disabled=true]")) continue;
      const c = css(t.el), size = parseFloat(c.fontSize);
      let fg = rgba(c.color), fade = 1;
      if (fg[3] < 0.1 && parseFloat(c.webkitTextStrokeWidth) > 0) fg = rgba(c.webkitTextStrokeColor);
      for (const a of ancestors(t.el)) fade *= css(a).opacity;
      if (fade < 0.05) { add("hidden text", `${quote(t.text)} has opacity 0`, name(t.el)); continue; }
      const g = ground(t.el, t.box, photos);
      if (g.photo) { add("over a photo", `${quote(t.text)} ${name(t.el)}`, name(t.el)); continue; }
      const need = size >= 24 || (size >= 18.6 && c.fontWeight >= 700) ? 3 : 4.5;
      const worstBg = g.colors.map((bg) => [ratio(over([fg[0], fg[1], fg[2], fg[3] * fade], bg), bg), bg]).sort((a, b) => a[0] - b[0])[0];
      if (worstBg[0] < need) add("contrast", `${worstBg[0].toFixed(1)} to 1 (needs ${need}): ${quote(t.text)} ${hex(fg)} on ${hex(worstBg[1])}, ${name(t.el)}`, name(t.el) + hex(fg) + hex(worstBg[1]));
    }

    // A fill against what it lies on. Text on it can read well while the shape is gone.
    for (const e of scope.querySelectorAll(FILLS)) {
      if (!shown(e)) continue;
      const c = css(e), box = e.getBoundingClientRect(), bg = rgba(c.backgroundColor);
      if (bg[3] < 0.5) continue;
      const under = ground((e.closest(".banner") || e).parentElement, box, []);
      if (under.photo) continue;
      const best = Math.min(...under.colors.map((g) => ratio(over(bg, g), g)));
      if (best < 1.4) add("fill disappears", `${best.toFixed(2)} to 1: ${hex(bg)} on ${hex(under.colors[0])}, ${name(e)}. Point --action or --team of this ground at the second color`, name(e) + hex(bg) + hex(under.colors[0]));
    }

    // Links and buttons.
    for (const a of scope.querySelectorAll("a")) {
      const href = a.getAttribute("href");
      if (!href || href === "#" || /^javascript:/i.test(href)) { add("dead link", `${quote(a.textContent)} goes nowhere (${href === null ? "no href" : `href="${href}"`})`); continue; }
      const url = new URL(href, location.href);
      if (url.origin !== location.origin || !/^http/.test(url.protocol)) continue;
      const path = url.pathname.replace(/(.)\/$/, "$1");
      if (/\.[a-z0-9]+$/i.test(path)) { if (!(await exists(path))) add("dead link", `${quote(a.textContent)} to ${path}, which is not in public`); }
      else if (!on(path)) add("dead link", `${quote(a.textContent)} to ${path}, a page that is off or does not exist`);
      if (url.hash.length > 1) wanted.push({ path, id: decodeURIComponent(url.hash.slice(1)), text: quote(a.textContent), add });
    }
    const thumb = W < 900 ? 40 : 32; // a mouse can hit a lower line than a thumb
    for (const e of scope.querySelectorAll("a, button, select, input, textarea, summary, [role=button]")) {
      if (!shown(e)) continue;
      const h = e.getBoundingClientRect().height, label = e.closest("label");
      const inSentence = e.tagName === "A" && css(e).display === "inline" && e.parentElement.textContent.trim().length > e.textContent.trim().length + 2;
      if (h < thumb - 0.5 && !inSentence && !(label && label.getBoundingClientRect().height >= thumb - 0.5)) add("small target", `${quote(e.textContent || e.getAttribute("aria-label") || e.tagName)} is ${Math.round(h)}px tall, ${name(e)}`, name(e));
    }
  }

  // ─── The walk ──────────────────────────────────────────────
  window.__audit = async ({ only, skip = [], pages: list, data = true } = {}) => {
    const S = window.__site;
    if (!S) return [{ page: "*", kind: "no window.__site", detail: "Run this against the dev server, not a build" }];
    const t0 = performance.now(), start = location.pathname, pages = S.pages(), walk = list || only || pages;
    const found = new Map(), heights = [];
    const adder = (page) => (kind, detail, key = detail) => {
      if (skip.includes(kind)) return;
      const k = `${kind}|${key}`, was = found.get(k);
      if (was) { if (!was.pages.includes(page)) was.pages.push(page); } else found.set(k, { kind, detail, pages: [page] });
    };
    // The data check, and the names of the kit that are still in a data file, by file.
    const C = await S.check();
    if (data) {
      let notes = [];
      try { notes = C.dataNotes(); } catch (e) { notes = [`the data check itself stopped: ${e.message}. An empty row or a missing field in a data file`]; }
      for (const n of notes) adder("src/data")("data", n);
    }
    const left = C.leftovers(), typed = new Set(Object.values(left).flat());
    for (const [f, names] of Object.entries(left)) adder(`src/data/${f}`)("leftover words", `${names.slice(0, 8).join(", ")}${names.length > 8 ? ` and ${names.length - 8} more` : ""}`, f);
    const madeUp = (text) => C.madeUp(text).filter((w) => !typed.has(w)); // on a page: words no data file holds
    const wanted = [], idsOf = new Map();

    for (const [i, page] of walk.entries()) {
      now = page;
      const add = adder(page);
      S.go(page);
      if (!(await until(() => { const m = document.querySelector("main"); return m && m.dataset.page === page; }, 3000))) { add("page does not open", page); continue; }
      const main = document.querySelector("main");
      for (const img of document.images) img.loading = "eager";
      await document.fonts.ready;
      await until(() => [...document.images].every((img) => img.complete), 6000);
      await tick();
      styles = new Map();
      if (i === 0) {
        // The top bar, the menu and the footer are the same everywhere: once is enough.
        const every = adder("every page"), bar = document.querySelector(".mast"), foot = document.querySelector("footer"), burger = document.querySelector(".burger");
        for (const part of [bar, foot]) if (part) await check(part, every, S.on, { madeUp, wanted });
        if (foot && foot.getBoundingClientRect().height > innerHeight) every("footer too tall", `${Math.round(foot.getBoundingClientRect().height)}px in a window of ${innerHeight}`);
        const openers = burger && shown(burger) ? [burger] : [...document.querySelectorAll(".nav-item > button")];
        for (const b of openers) {
          b.click(); await tick(); await tick(); styles = new Map();
          const menu = b === burger ? document.querySelector(".drawer") : b.nextElementSibling;
          if (menu && shown(menu)) await check(menu, every, S.on, { madeUp, wanted }); else every("menu does not open", quote(b.textContent));
          if (b === burger) b.click(); else document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
          await tick(); await tick();
        }
        styles = new Map();
      }
      if (main.querySelector("[data-broken]")) add("page crashed", "the short message stands in its place. The error is in the lines of the kind error");
      await check(main, add, S.on, { hero: page === "/" ? main.querySelector("header, .hero, section") : null, madeUp, wanted });
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
      idsOf.set(page, new Set(ids));
      for (const id of new Set(ids.filter((x, n) => ids.indexOf(x) !== n))) add("repeated id", id);
      const h1 = main.querySelectorAll("h1").length;
      if (h1 !== 1) add("headings", `${h1} h1 on the page, it needs exactly one`);
      if (!document.title || /undefined|null/.test(document.title)) add("broken text", `browser title ${quote(document.title)}`);
      heights.push([page, document.documentElement.scrollHeight]);
    }
    // A link to a place on a page (#2019-state): is that place there? Only for pages in this walk.
    for (const w of wanted) if (idsOf.has(w.path) && !idsOf.get(w.path).has(w.id)) w.add("dead link", `${w.text} to ${w.path}#${w.id}, which is not on that page`);
    for (const e of errors.splice(0)) adder(e.page)("error", e.words);
    S.go(start);

    const line = ({ kind, detail, pages: p }) => ({ page: p.length > 4 ? `${p.slice(0, 3).join(", ")} and ${p.length - 3} more` : p.join(", "), kind, detail });
    const rows = [...found.values()], look = rows.filter((r) => r.kind === "over a photo");
    const tall = heights.sort((a, b) => b[1] - a[1]).map(([p, h]) => `${p} ${h}`).join(", ");
    return [...rows.filter((r) => r.kind !== "over a photo").sort((a, b) => a.kind.localeCompare(b.kind)).map(line), ...look.map(line),
      { page: `${walk.length} pages at ${innerWidth} wide`, kind: "page heights", detail: `${tall}. Took ${((performance.now() - t0) / 1000).toFixed(1)}s` }];
  };
  return "window.__audit is ready";
})();
