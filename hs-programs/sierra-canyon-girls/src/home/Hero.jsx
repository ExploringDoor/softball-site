// THE FIRST SCREEN: this season's team photo, whole, the school crest, the name of the program,
// one true line, and the latest result and the next game as lines of type.
// The words are in site.hero, the results and the countdown come from schedule.js.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Logo, Go } from "../shared/ui";
import { fmt, fmtTime, gameTime, nextGame, lastResult, lastLabel, seasonRecord, recText, outcome, scoreText, versus, placeOf, where, plural } from "../lib/derive";
import "./hero.css";

// "3 days, 9 hours to tip off", counted down while the page is open.
function TipOff({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 20000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return <span role="timer">{s === 0 ? "Tip off" : `${(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off`}</span>;
}

const day = (g) => fmt(g.iso, { weekday: "short", month: "short", day: "numeric" });
// "Mission League game", the tournament, or where it is played.
const about = (g) => g.event || (g.conf ? `${site.leagueShort} game` : placeOf(g) !== where(g) ? placeOf(g) : "");

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  return (
    <header className="hero field">
      <figure className="hero-photo">
        <img src={h.photo} alt={h.alt || ""} width={h.w} height={h.h} />
        {h.caption && <figcaption>{h.caption}</figcaption>}
      </figure>
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <div>
            {h.kicker && <p className="hero-kicker">{h.kicker}</p>}
            <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot}</span></h1>
          </div>
        </div>
        {h.line && <p className="hero-line">{h.line}</p>}
        <div className="hero-live">
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">{lastLabel()}, {day(last)}</span>
              <span className="hero-main"><b className={outcome(last) === "W" ? "win" : "loss"}>{outcome(last)} {scoreText(last)}</b> {versus(last)} {last.opp}</span>
              <span className="hero-sub">{[`${recText(rec)} this season`, about(last)].filter(Boolean).join(". ")}</span>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game, {day(next)}</span>
              <span className="hero-main">{versus(next)} {next.opp}</span>
              <span className="hero-sub">{[next.tbd ? "Time to be announced" : fmtTime(next.iso), about(next)].filter(Boolean).join(". ")}{!next.tbd && <>. <TipOff to={gameTime(next)} /></>}</span>
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
