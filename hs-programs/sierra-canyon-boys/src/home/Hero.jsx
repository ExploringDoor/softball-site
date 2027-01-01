// THE FIRST SCREEN: this season's team photo, whole, the school crest, the program's name, one true line,
// and the latest result and the next game as lines of type. Every word of the last three comes from
// schedule.js, so it is right the morning after a game is entered.
import { site } from "../data/site";
import { Logo, Go } from "../shared/ui";
import { lastResult, lastLabel, nextGame, seasonRecord, recText, scoreText, outcome, versus, fmt, fmtTime } from "../lib/derive";
import "./hero.css";

const short = { month: "short", day: "numeric" };

export default function Hero() {
  const h = site.hero, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const word = { W: "Won", L: "Lost", T: "Tied" };
  return (
    <header className="hero field">
      <figure className="hero-photo">
        <img src={h.photoWide} width={h.w} height={h.h} alt={h.alt} />
      </figure>
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <div>
            <p className="label hero-sport">{site.sport}</p>
            <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot}</span></h1>
          </div>
        </div>
        <p className="hero-line">{h.line}{rec.played > 0 ? `. ${recText(rec)} in ${site.season}.` : "."}</p>
        <dl className="hero-now">
          {last && (
            <Go to="/schedule" className="hero-row">
              <dt className="label">{lastLabel()}, {fmt(last.iso, short)}</dt>
              <dd>{word[outcome(last)]} {scoreText(last)} {versus(last)} {last.opp}</dd>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <dt className="label">Next game, {fmt(next.iso, { weekday: "short", ...short })}</dt>
              <dd>{versus(next) === "at" ? "At" : "vs"} {next.opp}{next.tbd ? "" : `, ${fmtTime(next.iso)}`}</dd>
            </Go>
          )}
        </dl>
      </div>
    </header>
  );
}
