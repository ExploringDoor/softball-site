// Photos: an uneven gallery grouped by season. Tap a picture to see all of it.
// The viewer never crops: a tall photo is fitted to the screen height.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { gallery, photoCredit, titlePhotos } from "../data/photos";
import { photoCredits, collegeCredits } from "../data/alumni";
import { PageHead, Section, Empty } from "../shared/ui";
import { plural, pageOn } from "../lib/derive";

const FIRST = 9;

export default function PhotosPage() {
  const all = gallery.filter((p) => p && p.src);
  const seasons = [...new Set(all.map((p) => p.season || ""))].sort((a, b) => (a && b ? b.localeCompare(a) : a ? -1 : 1));
  const [more, setMore] = useState({});
  const [open, setOpen] = useState(-1);
  // "Title nights" comes first: every championship photo in one set, newest title first.
  const titleSet = [...titlePhotos].sort((a, b) => b.year - a.year).map((p) => ({ ...p, caption: `${p.year}: ${p.caption}` }));
  const groups = [...(titleSet.length ? [["Title nights", titleSet]] : []), ...seasons.map((se) => [se, all.filter((p) => (p.season || "") === se)])].map(([se, list]) => {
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
            <div className="gallery">
              {g.visible.map((p) => (
                <button type="button" key={shown.indexOf(p)} className={p.whole ? "whole" : ""} onClick={() => setOpen(shown.indexOf(p))} aria-label={`Open photo: ${p.alt}`}>
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" width={p.w || undefined} height={p.h || undefined} style={{ objectPosition: p.pos || "50% 20%" }} />
                  {(p.caption || p.credit) && <span>{p.caption}{p.credit ? `${p.caption ? ". " : ""}Photo: ${p.credit}` : ""}</span>}
                </button>
              ))}
            </div>
            {!g.full && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setMore({ ...more, [g.se]: true })}>Show all {g.list.length}</button></div>}
          </div>
        ))}
        {photoCredit && all.length > 0 && <p className="small muted" style={{ marginTop: 12 }}>{photoCredit}</p>}
        {photoCredits.length > 0 && (
          <div id="credits" style={{ marginTop: 26 }}>
            <h2 className="h2" style={{ marginBottom: 12 }}>Photo credits</h2>
            <p className="small muted" style={{ maxWidth: 760 }}>Alumni portraits on the Next Level and All Time Greats pages are freely licensed photos from Wikimedia Commons, cropped for this site. Each is listed with its author and license.</p>
            <div className="rows" style={{ marginTop: 10 }}>
              {photoCredits.map((c) => (
                <a className="row" key={c.who} href={c.page} target="_blank" rel="noopener noreferrer">
                  <div className="row-main"><div className="row-title">{c.who}</div><div className="row-meta">Photo by {c.author}. {c.license}. Cropped.</div></div>
                  <div className="row-end small-end">File page</div>
                </a>
              ))}
            </div>
            {collegeCredits.length > 0 && (
              <>
                <p className="small muted" style={{ maxWidth: 760, marginTop: 18 }}>Headshots of players in college now come from each college's official roster page, or from the team's own posts.</p>
                <div className="rows" style={{ marginTop: 10 }}>
                  {collegeCredits.map((c) => (
                    <a className="row" key={c.who} href={c.page} target="_blank" rel="noopener noreferrer">
                      <div className="row-main"><div className="row-title">{c.who}</div><div className="row-meta">{c.from}. Cropped.</div></div>
                      <div className="row-end small-end">Source</div>
                    </a>
                  ))}
                </div>
              </>
            )}
            <p className="small muted" style={{ maxWidth: 760, marginTop: 18 }}>Coach Rice's portrait is from his Nike Basketball Camp bio. Current player headshots are cut from the team's own summer roster graphic, where each face is printed with the player's name.</p>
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
