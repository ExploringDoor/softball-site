// The first screen: Milton navy, the athletic department's own M big and clean, the program's
// name in plain strong type, one true line, and the season so far with the latest result as one
// line of type. The next game has its own block right below (HomePage.jsx), so it is not said twice.
// No photograph: none of the team could be taken from a source the site may use.
import { site } from "../data/site";
import { Logo, whole, Go } from "../shared/ui";
import { fmt, lastResult, lastLabel, seasonRecord, recText, outcome, scoreText, versus } from "../lib/derive";
import "./hero.css";

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), rec = seasonRecord();
  const won = last && { W: "Won", L: "Lost", T: "Tied" }[outcome(last)];
  const inRegion = rec.conf.w + rec.conf.l > 0;
  return (
    <header className="hero deep">
      <div className="hero-in">
        <Logo className="hero-logo" alt={`${site.school} athletics logo`} />
        <div className="hero-words">
          {h.kicker && <div className="label hero-kicker">{h.kicker}</div>}
          <h1 className="hero-name"><span className="phrase">{site.schoolShort} {site.mascot}</span> <span className="phrase">Basketball</span></h1>
          {h.line && <p className="hero-line">{whole(h.line)}</p>}
          <div className="hero-now">
            {last && (
              <Go to="/schedule" className="hero-row">
                <span className="label">This season</span>
                <b>{inRegion ? `${recText(rec.conf)} in the region` : `${recText(rec)} overall`}</b>
                <span>{inRegion ? `${recText(rec)} overall. ` : ""}{whole(`${lastLabel()}: ${won.toLowerCase()}${scoreText(last) ? ` ${scoreText(last)}` : ""} ${versus(last)} ${last.opp}, ${fmt(last.iso, { month: "short", day: "numeric" })}.`)}</span>
              </Go>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
