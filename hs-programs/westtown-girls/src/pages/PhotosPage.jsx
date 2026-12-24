// Photos: an uneven gallery grouped by season. Tap a picture to see all of it.
// The viewer never crops: a tall photo is fitted to the screen height.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { gallery, photoCredit, photoCredits } from "../data/photos";
import { titles, levels } from "../data/titles";
import { sets, setCredit } from "../data/albums";
import { PageHead, Section, Empty } from "../shared/ui";
import { plural, pageOn } from "../lib/derive";

const FIRST = 9;

export default function PhotosPage() {
  // Every photo paired with a title in titles.js comes first, as one set.
  const label = (t) => `${t.year} ${(levels.find((l) => l.key === t.level) || {}).short || ""}`.trim();
  const titleShots = [...titles].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
    .flatMap((t) => (t.photos || []).map((ph) => ({ ...ph, season: "Title nights", whole: true, caption: `${label(t)}: ${ph.caption || "champions"}` })));
  // Then the school's game albums, one set each, then everything else by season.
  const setShots = sets.flatMap((s) => s.photos.map((ph) => ({ ...ph, alt: ph.caption, season: s.title, whole: true })));
  const all = [...titleShots, ...setShots, ...gallery.filter((p) => p && p.src && !titleShots.some((t) => t.src === p.src))];
  const lead = ["Title nights", ...sets.map((s) => s.title)];
  const rank = (x) => (lead.includes(x) ? lead.indexOf(x) : lead.length);
  const seasons = [...new Set(all.map((p) => p.season || ""))].sort((a, b) => (rank(a) - rank(b)) || (a && b ? b.localeCompare(a) : a ? -1 : 1));
  const subOf = (se) => (sets.find((s) => s.title === se) || {}).sub;
  const [more, setMore] = useState({});
  const [open, setOpen] = useState(-1);
  const groups = seasons.map((se) => {
    const list = all.filter((p) => (p.season || "") === se);
    const full = more[se] || list.length <= FIRST + 2;
    return { se, list, visible: full ? list : list.slice(0, FIRST), full };
  });
  const shown = groups.flatMap((g) => g.visible);
  const step = (d) => setOpen((i) => (shown.length ? (i + d + shown.length) % shown.length : -1));
  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(-1); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, shown.length]);
  const cur = open >= 0 ? shown[open] : null;
  return (
    <>
      <PageHead id="photos" kicker="Media" title="Photos" sub={`${site.name} basketball, from the program's own camera roll.`} />
      <Section>
        {all.length === 0 ? <Empty title="Photos post here">Team photos will be added through the season.</Empty> : groups.map((g) => (
          <div key={g.se || "other"} className="month">
            <div className="sec-head"><h2 className="h2">{g.se || "More photos"}</h2><span className="label">{plural(g.list.length, "photo")}</span></div>
            {subOf(g.se) && <p className="small muted" style={{ marginTop: -6, marginBottom: 14 }}>{subOf(g.se)} {setCredit}.</p>}
            <div className="gallery">
              {g.visible.map((p) => (
                <button type="button" key={shown.indexOf(p)} className={p.whole ? "whole" : ""} onClick={() => setOpen(shown.indexOf(p))} aria-label={`Open photo: ${p.alt}`}>
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" width={p.w || undefined} height={p.h || undefined} style={{ objectPosition: p.pos || "50% 20%" }} />
                  {p.caption && <span>{p.caption}</span>}
                </button>
              ))}
            </div>
            {!g.full && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setMore({ ...more, [g.se]: true })}>Show all {g.list.length}</button></div>}
          </div>
        ))}
        {photoCredit && all.length > 0 && <p className="small muted" style={{ marginTop: 12 }}>{photoCredit}</p>}
        {photoCredits && photoCredits.length > 0 && (
          <div className="month" id="credits">
            <h2 className="h2">Photo credits</h2>
            <ul className="plain">{photoCredits.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        )}
        <div className="btn-row">{pageOn("follow") && <a className="btn btn-line" href="/follow">Follow the {site.mascot}</a>}</div>
      </Section>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo" onClick={() => setOpen(-1)}>
          <img src={cur.src} alt={cur.alt} />
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <button className="btn btn-line btn-sm" onClick={() => step(-1)}>Back</button>
            <span className="lightbox-cap">{cur.caption || cur.alt}{cur.credit ? `. Photo: ${cur.credit}` : ""}</span>
            <button className="btn btn-line btn-sm" onClick={() => step(1)}>Next</button>
            <button className="btn btn-sm" onClick={() => setOpen(-1)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
