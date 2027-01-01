// THE FIRST SCREEN. A maroon field, the round DB BASKETBALL mark from the school's own basketball
// page, the program's name in plain type, one true line (the state titles, counted from
// titles.js), this season's record and the latest final as lines of type, and one real photo,
// whole. With site.hero.photo "" it is the field, the mark and the name and nothing else.
import { site } from "../data/site";
import { Buttons, Go } from "../shared/ui";
import { Figure } from "../shared/photos";
import { fmt, lastResult, lastLabel, seasonRecord, recText, outcome, hasScore, versus, titlesOf, plural, levelOf } from "../lib/derive";
import "./hero.css";

const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

export default function Hero() {
  const h = site.hero || {}, rec = seasonRecord(), last = lastResult(), state = titlesOf("state").map((t) => t.year), lv = levelOf("state");
  const conf = rec.conf.w + rec.conf.l > 0 ? `, ${recText(rec.conf)} ${site.leagueShort}` : "";
  const o = last && outcome(last), r = last && last.result;
  const photo = h.photo ? { src: h.photo, w: h.w, h: h.h, alt: h.alt, caption: h.caption } : null;
  return (
    <header className={`hero field${photo ? "" : " no-photo"}`}>
      <div className="hero-in">
        <div className="hero-words">
          <div className="hero-id">
            <img className="hero-badge" src={site.badge || site.logo} width="560" height="560" alt={`${site.school} basketball logo`} />
            <div>
              {h.place && <p className="label">{h.place}</p>}
              <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot} Basketball</span></h1>
            </div>
          </div>
          {state.length > 0 && <p className="hero-line"><b>{plural(state.length, lv.one, lv.plural)}</b><span>{list(state)}</span></p>}
          <dl className="hero-facts">
            {rec.played > 0 && <div><dt>{site.season}</dt><dd><b>{recText(rec)}</b>{conf}</dd></div>}
            {last && (
              <div><dt>{lastLabel()}</dt><dd><Go to="/schedule">
                {hasScore(last) ? <><b className={o === "W" ? "win" : "loss"}>{o} {r.us}-{r.them}</b> {versus(last)} {last.opp}</> : <b>{o === "W" ? "Beat" : "Lost to"} {last.opp}</b>}, {fmt(last.iso, { month: "short", day: "numeric" })}
              </Go></dd></div>
            )}
          </dl>
          <Buttons items={[["Schedule", "/schedule"], ["Roster", "/roster"], ["Championships", "/championships"]]} />
        </div>
        {photo && <Figure p={photo} tall={620} eager className="hero-photo" />}
      </div>
    </header>
  );
}
