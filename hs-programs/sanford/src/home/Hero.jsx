// THE FIRST SCREEN. No team photo may be used yet, so it is what the brief asks for in that case:
// a solid field of the school blue, the school's pine tree big, the name in plain strong type, one
// true line, and the latest result as a line of type. The next game and its clock follow right under it.
import { site } from "../data/site";
import { Logo, Go } from "../shared/ui";
import { fmt, lastResult, seasonRecord, recText, outcome, scoreText, versus } from "../lib/derive";
import "./hero.css";

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), rec = seasonRecord();
  const conf = rec.conf.w + rec.conf.l > 0 ? `, ${recText(rec.conf)} in the ${site.leagueShort}` : "";
  return (
    <header className="hero field">
      <div className="wrap hero-in">
        <Logo className="hero-logo" />
        <div className="hero-words">
          {h.kicker && <p className="kicker">{h.kicker}</p>}
          <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot}</span></h1>
          <p className="hero-sport">{site.sport}</p>
          {h.line && <p className="hero-line">{h.line}</p>}
          {last && (
            <Go to="/schedule" className="hero-last">
              <span className="label">Last game, {fmt(last.iso, { weekday: "short", month: "short", day: "numeric" })}</span>
              <span className="hero-score"><b className={outcome(last) === "W" ? "win" : "loss"}>{outcome(last)} {scoreText(last)}</b> {versus(last)} {last.opp}</span>
              <span className="hero-rec">{recText(rec)} this season{conf}</span>
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
