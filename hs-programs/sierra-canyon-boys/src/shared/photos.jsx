// Everything that shows a picture: faces, whole photos, galleries, the full screen
// viewer and the credits. Nothing here ever cuts a head off or stretches a photo.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { creditLines } from "../data/photos";
import { initials, plural } from "../lib/format";
import { pageOn } from "../lib/derive";
import { alumFace, commonsCredits, usesCollegePhotos, once } from "../lib/photos";
import { whole } from "./text";

const ratio = (p) => (p.w > 0 && p.h > 0 ? p.w / p.h : 1.5);

// A portrait, or a tile: a jersey number or a class year (tile), else the initials.
//   photo  "/photos/players/first-last.jpg" or { src, pos }     size  "sm", "", "lg", "xl"
// A portrait is never drawn wider than its file: a 160px staff headshot stays 160px wide in a
// slot made for 260. The cap is read from the file itself once it has loaded.
const fitFace = (e) => { const img = e.currentTarget; if (img.naturalWidth > 0 && img.parentElement) img.parentElement.style.maxWidth = `${img.naturalWidth}px`; };
export const Face = ({ name, photo, pos, size = "", tile }) => {
  const p = photo && typeof photo === "object" ? photo : { src: photo, pos };
  const cls = `face${size ? " " + size : ""}`;
  return p.src
    ? <div className={cls}><img src={p.src} alt="" loading="lazy" style={{ objectPosition: p.pos || pos }} onLoad={fitFace} /></div>
    : <div className={`${cls} face-in`} aria-hidden="true">{tile || initials(name, 2)}</div>;
};
// A face looked up by name: portraits in alumni.js, or a current player's own photo. The tile
// of somebody without a photo is the class year: '19.
export const AlumFace = ({ name, classOf, year, size }) => <Face name={name} photo={alumFace(name, classOf, year)} size={size} tile={classOf ? `’${String(classOf).slice(-2)}` : ""} />;

// ─── The viewer ──────────────────────────────────────────────
// One for the whole page (App.jsx holds it). Every Figure and Gallery signs its photos in, so a
// tap on any picture opens the viewer there and Next walks through all pictures of the page in
// order. openPhotos(list) shows only that list, the photos of one title for example.
const signed = new Map(); // element on the page -> its photos
let show = () => {};
const useSigned = (photos) => {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el) signed.set(el, photos); return () => { signed.delete(el); }; });
  return ref;
};
export const openPhotos = (list, src) => { const all = once(list.filter((p) => p && p.src)); if (all.length) show({ list: all, at: Math.max(0, all.findIndex((p) => p.src === src)) }); };
const openHere = (p) => openPhotos([...signed].sort(([a], [b]) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)).flatMap(([, list]) => list), p.src);

// Opening adds a step to the browser history, so Back closes the viewer and stays on the page.
export const ViewerHost = () => {
  const [view, setView] = useState(null);
  show = (v) => { window.history.pushState({ viewer: true }, ""); setView(v); };
  useEffect(() => {
    const onPop = () => setView(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return view ? <Viewer {...view} go={(at) => setView({ ...view, at })} close={() => window.history.back()} /> : null;
};

// The whole photo fitted to the screen, its caption, back, next, close. Swipe left and right,
// double tap or Zoom to look closer and drag around. Arrow keys and Escape work, focus stays
// inside and goes back where it was.
const Viewer = ({ list, at, go, close }) => {
  const box = useRef(null), pic = useRef(null), touch = useRef({});
  const [zoom, setZoom] = useState(null); // { width, x, y }: x and y are the spot that was tapped, 0 to 1
  const p = list[at];
  const step = (d) => { setZoom(null); go((at + d + list.length) % list.length); };
  const toggle = (x = 0.5, y = 0.5) => {
    const el = pic.current, img = el && el.querySelector("img");
    if (!img) return;
    // A wide team photo grows to the full height of the screen, an upright one to twice its size.
    setZoom((z) => (z ? null : { width: Math.round(Math.max(el.clientHeight * (img.offsetWidth / img.offsetHeight), img.offsetWidth * 2)), x, y }));
  };
  useLayoutEffect(() => {
    const el = pic.current;
    if (zoom && el) { el.scrollLeft = zoom.x * el.scrollWidth - el.clientWidth / 2; el.scrollTop = zoom.y * el.scrollHeight - el.clientHeight / 2; }
  }, [zoom]);
  useEffect(() => {
    const before = document.activeElement, root = document.documentElement;
    root.classList.add("locked");
    if (box.current) box.current.focus();
    return () => { root.classList.remove("locked"); if (before && before.focus) before.focus({ preventScroll: true }); };
  }, []);
  const spot = (x, y) => { const r = pic.current.querySelector("img").getBoundingClientRect(); return [(x - r.left) / r.width, (y - r.top) / r.height]; };
  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = { ...touch.current, x: t.clientX, y: t.clientY, one: e.touches.length === 1 }; };
  const onTouchEnd = (e) => {
    const t = e.changedTouches[0], was = touch.current, dx = t.clientX - was.x, dy = t.clientY - was.y, now = Date.now();
    if (!was.one || e.touches.length) return;
    if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      const twice = now - (was.tapped || 0) < 320;
      touch.current = { tapped: twice ? 0 : now, touched: now };
      if (twice) { e.preventDefault(); toggle(...spot(t.clientX, t.clientY)); }
    } else if (!zoom && list.length > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
  };
  const onKey = (e) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "Tab") {
      const btns = [...box.current.querySelectorAll("button")], first = btns[0], last = btns[btns.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  return createPortal(
    <div className="viewer deep" role="dialog" aria-modal="true" aria-label="Photo" tabIndex={-1} ref={box} onKeyDown={onKey}>
      <div className="viewer-bar">
        <span className="label">{at + 1} of {list.length}</span>
        <button type="button" className="btn btn-line btn-sm" onClick={() => toggle()}>{zoom ? "Whole photo" : "Zoom"}</button>
        <button type="button" className="btn btn-line btn-sm" onClick={close}>Close</button>
      </div>
      <div
        className={`viewer-pic${zoom ? " zoomed" : ""}`} ref={pic} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        onClick={(e) => { if (e.target === e.currentTarget && !zoom) close(); }}
        onDoubleClick={(e) => { if (Date.now() - (touch.current.touched || 0) > 700) toggle(...spot(e.clientX, e.clientY)); }}
      >
        <img key={p.src} src={p.src} alt={p.alt || p.caption || ""} style={zoom ? { width: zoom.width } : undefined} />
      </div>
      <p className="viewer-cap">{whole(p.caption || p.alt)}{p.from === "commons" && p.author ? `${/[.!?]$/.test(String(p.caption || p.alt || "").trim()) ? "" : "."} Photo: ${p.author}, ${p.license}.` : ""}</p>
      {list.length > 1 && (
        <div className="viewer-bar viewer-nav">
          <button type="button" className="btn btn-line btn-sm" onClick={() => step(-1)}>Previous</button>
          <button type="button" className="btn btn-line btn-sm" onClick={() => step(1)}>Next</button>
        </div>
      )}
    </div>,
    document.body,
  );
};

// ─── Whole photos ────────────────────────────────────────────
// One whole photo with its caption. It is never drawn larger than the file, nor taller than tall.
export const Figure = ({ p, tall = 720, eager = false, className }) => {
  const ref = useSigned([p]);
  return (
    <figure ref={ref} className={className} style={{ maxWidth: Math.round(Math.min(p.w || 1600, tall * ratio(p))) }}>
      <button type="button" className="pic-open" onClick={() => openHere(p)} aria-label={`Open photo: ${p.alt || p.caption || "photo"}`}>
        <img src={p.src} alt={p.alt || p.caption || ""} width={p.w} height={p.h} loading={eager ? undefined : "lazy"} style={p.pos ? { objectPosition: p.pos } : undefined} />
      </button>
      {p.caption && <figcaption>{whole(p.caption)}</figcaption>}
    </figure>
  );
};

// Desktop: photos split into full rows about "row" high, with nobody left over on the last one.
const inRows = (list, row) => {
  const total = list.reduce((a, p) => a + ratio(p), 0), want = (total * row) / 1140;
  const low = Math.max(1, Math.floor(want)), n = want > Math.sqrt(low * (low + 1)) ? low + 1 : low;
  const rows = Array.from({ length: n }, () => []);
  let x = 0;
  list.forEach((p, i) => { rows[Math.min(n - 1, Math.floor(((x + ratio(p) / 2) / total) * n))].push(i); x += ratio(p); });
  return rows.filter((r) => r.length);
};
// How wide a picture may get. A row of two or more runs to both edges, unless that makes it
// nearly twice as high as the others or draws a picture larger than its file.
const mostOf = (list, r, high) => {
  const tall = (1140 - 10 * (r.length - 1)) / r.reduce((a, i) => a + ratio(list[i]), 0);
  const fill = r.length > 1 && tall <= high * 1.9 && r.every((i) => !list[i].w || tall * ratio(list[i]) <= list[i].w);
  return (i) => (fill ? "none" : `${Math.round(Math.min(list[i].w || 4000, ratio(list[i]) * high * 1.45))}px`);
};
// Phone: the first picture takes the full width, the rest stand two across at one height. Two
// upright ones at the top share the first row, and one left over at the end is large again.
const shares = (list) => {
  const out = [];
  let i = list.length > 1 && ratio(list[0]) < 1.1 && ratio(list[1]) < 1.1 ? 0 : 1;
  for (; i + 1 < list.length; i++) {
    const a = ratio(list[i]), part = a / (a + ratio(list[i + 1]));
    if (part > 0.27 && part < 0.73) { out[i] = part; out[i + 1] = 1 - part; i++; }
  }
  return out.map((s) => `calc((100% - 10px) * ${s.toFixed(4)})`);
};

// Whole photos in even rows, caption underneath. A tap opens the viewer.
//   first  show this many and offer the rest with a button (0: show all)
//   row    about how high a row is on a desktop, in pixels (one or two photos alone get more)
export const Gallery = ({ photos, first = 0, row, captions = true }) => {
  const [all, setAll] = useState(false);
  const list = (photos || []).filter((p) => p && p.src);
  const ref = useSigned(list);
  const shown = first > 0 && !all && list.length > first + 1 ? list.slice(0, first) : list;
  if (!list.length) return null;
  const share = shares(shown), high = row || [0, 460, 340][list.length] || 250;
  const rows = inRows(shown, high).map((r) => ({ r, most: mostOf(shown, r, high) }));
  const picture = (i, most) => {
    const p = shown[i];
    return (
      <figure key={p.src + i} style={{ "--r": ratio(p).toFixed(3), "--share": share[i], "--most": most(i) }}>
        <button type="button" className="pic-open" onClick={() => openHere(p)} aria-label={`Open photo: ${p.alt || p.caption || "photo"}`}>
          <img src={p.src} alt={p.alt || p.caption || ""} width={p.w} height={p.h} loading="lazy" decoding="async" />
        </button>
        {captions && p.caption && <figcaption>{whole(p.caption)}</figcaption>}
      </figure>
    );
  };
  return (
    <div ref={ref}>
      <div className="gallery">{rows.map(({ r, most }) => <div className="gal-row" key={r[0]}>{r.map((i) => picture(i, most))}</div>)}</div>
      {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "photo")}</button></div>}
    </div>
  );
};

// ─── Credits ─────────────────────────────────────────────────
// Every Commons picture by name, author and license, then one line for college headshots and one
// for the school's own pictures. The full list has one home: the Photos page, or Policies while
// Photos is switched off. <Credits link /> is the one line for a page that shows faces.
export const creditsHome = () => (pageOn("photos") ? "/photos#credits" : pageOn("policies") ? "/policies#credits" : "");
export const Credits = ({ link = false }) => {
  const list = commonsCredits();
  const lines = [creditLines.school, usesCollegePhotos() && creditLines.college].filter(Boolean);
  if (!list.length && !lines.length) return null;
  if (link && creditsHome()) return <p className="src">Who took the pictures: <a href={creditsHome()}>photo credits</a>.</p>;
  const to = (href, text) => (href ? <a href={href} target="_blank" rel="noopener noreferrer">{text}</a> : text);
  return (
    <div className="credits" id="credits">
      <h2 className="h3">Photo credits</h2>
      {lines.map((l) => <p className="src" key={l}>{l}</p>)}
      {list.length > 0 && (
        <>
          <p className="src">These photos are from Wikimedia Commons. They are cropped for this site.</p>
          <ul>{list.map((c) => <li key={c.url || c.title}>{to(c.url, c.title)}{/\.$/.test(String(c.title || "")) ? " " : ". "}{c.author ? `Photo: ${c.author}. ` : ""}{to(c.licenseUrl, c.license)}</li>)}</ul>
        </>
      )}
    </div>
  );
};
