// THE FIRST SCREEN. A solid field of Bottle Green under the crest of the top bar: the program's
// name in plain strong type, one true line, and the one game picture of a Hawk that may be shown,
// whole and with its credit. No slogan, no drawing. The last result and the next game follow as
// lines of type (ResultStrip and NextTicket in HomePage.jsx).
import { site } from "../data/site";
import { titles } from "../data/titles";
import { seasonRecord, recText, fmtDay, fmt, fmtTime, lastResult, nextGame, outcome, scoreText, versus } from "../lib/derive";
import { openPhotos } from "../shared/photos";
import "./hero.css";

export default function Hero() {
  const h = site.hero || {}, p = h.photo && h.photo.src ? h.photo : null;
  const state = titles.filter((t) => t.level === "state").map((t) => t.year).sort((a, b) => a - b);
  const rec = seasonRecord(), last = lastResult(), next = nextGame();
  const day = { weekday: "short", month: "short", day: "numeric" };
  return (
    <header className={`hero field${p ? " has-photo" : ""}`}>
      <div className="wrap hero-in">
        <div className="hero-words">
          <p className="hero-place">{site.school}, {site.town}</p>
          <h1 className="hero-name"><span className="hero-school">{site.schoolShort}</span> <span className="hero-team">{site.mascot} Basketball</span></h1>
          <p className="hero-line"><b>{state.length}</b> <span>state championships<small>{state[0]} to {state[state.length - 1]}</small></span></p>
          <dl className="hero-facts">
            {rec.played > 0 && <div><dt>{site.season}</dt><dd>{recText(rec)}{rec.conf.w + rec.conf.l > 0 ? `, ${recText(rec.conf)} in ${site.leagueShort}` : ""}</dd></div>}
            {last && <div><dt>Last game</dt><dd>{outcome(last)} {scoreText(last)} {versus(last)} {last.opp}, {fmt(last.iso, { month: "short", day: "numeric" })}</dd></div>}
            {next && <div><dt>Next game</dt><dd>{versus(next)} {next.opp}, {fmt(next.iso, day)}{next.tbd ? "" : `, ${fmtTime(next.iso)}`}</dd></div>}
            <div className="wide-only"><dt>Home floor</dt><dd>{site.court}, {site.gym}</dd></div>
            {h.asOf && <div><dt>Updated</dt><dd>{fmtDay(h.asOf)}</dd></div>}
          </dl>
        </div>
        {p && (
          <figure className="hero-photo">
            <button type="button" onClick={() => openPhotos([p], p.src)} aria-label="Open the photo">
              <img src={p.src} width={p.w} height={p.h} alt={p.alt || ""} />
            </button>
            <figcaption>{p.caption}{p.credit && <span> {p.credit}</span>}</figcaption>
          </figure>
        )}
      </div>
    </header>
  );
}
