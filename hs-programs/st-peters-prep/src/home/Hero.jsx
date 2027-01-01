// THE FIRST SCREEN: the real logo (the crest of the top bar hangs over this block), the name in
// plain type, one true line, this season's record with the latest final as a line of type, and
// the team photo with its trophies, every head whole.
import { site } from "../data/site";
import { whole } from "../shared/ui";
import { seasonRecord, lastResult, outcome, scoreText, versus, recText, fmt, pageOn } from "../lib/derive";
import "./hero.css";

export default function Hero() {
  const h = site.hero || {}, rec = seasonRecord(), last = lastResult();
  const lastLine = last ? `${outcome(last)} ${scoreText(last)} ${versus(last)} ${last.opp}, ${fmt(last.iso, { month: "short", day: "numeric" })}` : "";
  return (
    <header className="hero field">
      <div className="hero-words">
        <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot} Basketball</span></h1>
        {h.line && <p className="hero-line">{whole(h.line)}</p>}
        {rec.played > 0 && (
          <a className="hero-now" href={pageOn("schedule") ? "/schedule" : undefined}>
            <b>{recText(rec)}</b>
            <span><small>{site.season}{rec.conf.w + rec.conf.l > 0 ? `, ${recText(rec.conf)} ${site.leagueShort}` : ""}</small>{lastLine && <span>Last result: {lastLine}</span>}</span>
          </a>
        )}
      </div>
      {h.photo && (
        <figure className="hero-photo">
          <img src={h.photo} width={h.w} height={h.h} alt={h.alt || ""} fetchpriority="high" />
          {h.caption && <figcaption>{h.caption}</figcaption>}
        </figure>
      )}
    </header>
  );
}
