// The first screen: the 2026 state champions whole, the Block C, the program's name, one true
// line, and the last result and the next game as two lines of type.
import { site } from "../data/site";
import { Logo, whole, Go } from "../shared/ui";
import { fmt, fmtTime, lastResult, nextGame, seasonRecord, recText, outcome, scoreText, versus } from "../lib/derive";
import "./hero.css";

const day = { weekday: "long", month: "short", day: "numeric" };

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const won = last && { W: "Won", L: "Lost", T: "Tied" }[outcome(last)];
  return (
    <header className="hero paper">
      <figure className="hero-photo">
        <picture>
          {h.photoTall && <source media="(max-width: 700px)" srcSet={h.photoTall} />}
          <img src={h.photoWide} alt={h.alt || ""} />
        </picture>
        {h.caption && <figcaption>{h.caption}</figcaption>}
      </figure>
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <div>
            {h.kicker && <div className="label hero-kicker">{h.kicker}</div>}
            <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot} Basketball</span></h1>
          </div>
        </div>
        {h.line && <p className="hero-line">{whole(h.line)}</p>}
        <div className="hero-now">
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Last game</span>
              <b>{whole(`${won} ${scoreText(last)} ${versus(last)} ${last.opp}`)}</b>
              <span>{fmt(last.iso, { month: "short", day: "numeric" })}. {recText(rec)} this season.</span>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game</span>
              <b>{versus(next)} {next.opp}</b>
              <span>{fmt(next.iso, day)}{next.tbd ? ", time TBA" : `, ${fmtTime(next.iso)}`}</span>
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
