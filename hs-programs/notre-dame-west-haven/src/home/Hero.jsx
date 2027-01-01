// THE HERO for Notre Dame-West Haven. A real photo shown whole (the 2024 state champions at
// Mohegan Sun Arena), the school's knight and shield mark big, the name in plain type, one true
// line about the titles, then the latest result and the next game as two lines of type.
// Nothing is typed here that moves: the two lines come from schedule.js.
import { site } from "../data/site";
import { Logo, Go } from "../shared/ui";
import { lastResult, lastLabel, nextGame, outcome, scoreText, versus, placeOf, fmt, fmtTime, seasonRecord, recText } from "../lib/derive";
import "./hero.css";

const day = { weekday: "long", month: "long", day: "numeric" };

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const word = { W: "Won", L: "Lost", T: "Tied" };
  return (
    <header className="hero deep">
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <div>
            <p className="label hero-place">{h.place}</p>
            <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="hero-sub"><span className="phrase">{site.mascot}</span> <span className="phrase">Basketball</span></span></h1>
          </div>
        </div>
        <p className="hero-line">{h.line}. <span className="phrase">{h.line2}.</span></p>
        <div className="hero-now">
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game</span>
              <span className="hero-fact"><b>{versus(next)} {next.opp}</b> {fmt(next.iso, day)}{next.tbd ? "" : `, ${fmtTime(next.iso)}`}{placeOf(next) ? `, ${placeOf(next)}` : ""}</span>
            </Go>
          )}
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">{lastLabel()}</span>
              <span className="hero-fact"><b className={outcome(last) === "W" ? "win" : outcome(last) === "L" ? "loss" : ""}>{word[outcome(last)]} {scoreText(last)}</b> {versus(last)} {last.opp}, {fmt(last.iso, { month: "short", day: "numeric" })}</span>
            </Go>
          )}
          {rec.played > 0 && <p className="hero-rec"><b>{recText(rec)}</b> in {site.season}</p>}
        </div>
      </div>
      {h.photoWide && (
        <figure className="hero-photo">
          <img src={h.photoWide} alt={h.alt || ""} width={h.w} height={h.h} />
          {h.caption && <figcaption>{h.caption}</figcaption>}
        </figure>
      )}
    </header>
  );
}
