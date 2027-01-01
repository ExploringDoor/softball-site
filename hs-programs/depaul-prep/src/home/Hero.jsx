// THE FIRST SCREEN. A plain team site front: the state champions photo, whole; the Ram; the
// program's name; one true line; this season's record and the last result as lines of type.
// Every number here is counted from the data files.
import { site } from "../data/site";
import { Logo, Buttons, Go } from "../shared/ui";
import { openPhotos } from "../shared/photos";
import { fmt, lastResult, seasonRecord, recText, outcome, hasScore, versus, titlesOf } from "../lib/derive";
import "./hero.css";

const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

export default function Hero() {
  const h = site.hero || {}, rec = seasonRecord(), last = lastResult(), state = titlesOf("state").map((t) => t.year);
  const conf = rec.conf.w + rec.conf.l > 0 ? `, ${recText(rec.conf)} in the ${site.leagueShort}` : "";
  const o = last && outcome(last), r = last && last.result;
  const photo = { src: h.photo, w: h.w, h: h.h, alt: h.alt, caption: h.caption };
  return (
    <header className="hero">
      <div className="hero-in">
        <figure className="hero-photo">
          <button type="button" onClick={() => openPhotos([photo], photo.src)} aria-label="Open the photo">
            <img src={h.photo} width={h.w} height={h.h} alt={h.alt} fetchpriority="high" />
          </button>
          <figcaption>{h.caption}</figcaption>
        </figure>
        <div className="hero-words">
          <div className="hero-id">
            <Logo className="hero-logo" alt={`${site.school} ${site.mascot} logo`} />
            <div>
              <p className="label">{site.school}, {site.town.split(",")[0]}</p>
              <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot} Basketball</span></h1>
            </div>
          </div>
          {state.length > 0 && <p className="hero-line">State champions {list(state)}</p>}
          <dl className="hero-facts">
            {rec.played > 0 && <div><dt>{site.season}</dt><dd><b>{recText(rec)}</b>{conf}</dd></div>}
            {last && (
              <div><dt>Last game</dt><dd><Go to="/schedule">
                {hasScore(last) ? <><b className={o === "W" ? "win" : "loss"}>{o} {r.us}-{r.them}</b> {versus(last)} {last.opp}</> : <b>{o === "W" ? "Beat" : "Lost to"} {last.opp}</b>}, {fmt(last.iso, { month: "short", day: "numeric" })}
              </Go></dd></div>
            )}
            {h.formerly && <div><dt>Since {site.firstSeason.slice(0, 4)}</dt><dd>{h.formerly}</dd></div>}
          </dl>
          <Buttons items={[["Schedule", "/schedule"], ["Roster", "/roster"], ["Championships", "/championships"]]} />
        </div>
      </div>
    </header>
  );
}
