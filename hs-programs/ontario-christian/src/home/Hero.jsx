// THE FIRST SCREEN: this year's team, whole, with the logo, the name, one true line, the
// latest result and the next game as lines of type. Words are in site.hero, the results come
// from schedule.js.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Logo, Go } from "../shared/ui";
import { fmt, tipTime, gameTime, nextGame, lastResult, seasonRecord, recText, outcome, scoreText, versus, plural } from "../lib/derive";
import "./hero.css";

// "3 days, 9 hours to tip off", counted down once a minute.
function TipOff({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return <span role="timer">{s === 0 ? "Tip off" : `${(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off`}</span>;
}

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const day = (g) => fmt(g.iso, { weekday: "short", month: "short", day: "numeric" });
  return (
    <header className="hero deep">
      <figure className="hero-photo"><img src={h.photo} alt={h.alt || ""} width={h.w} height={h.h} /></figure>
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <div>
            {h.kicker && <p className="kicker">{h.kicker}</p>}
            <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot}</span></h1>
            {h.line && <p className="hero-line">{h.line}</p>}
          </div>
        </div>
        <div className="hero-live">
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Last game, {day(last)}</span>
              <span className="hero-main"><b className={outcome(last) === "W" ? "win" : "loss"}>{outcome(last)} {scoreText(last)}</b> {versus(last)} {last.opp}</span>
              <span className="hero-sub">{recText(rec)} this season{last.event ? `. ${last.event}` : ""}</span>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game, {day(next)}</span>
              <span className="hero-main">{versus(next)} {next.opp}</span>
              <span className="hero-sub">{next.tbd ? "Time to be announced" : tipTime(next)}{next.event ? `. ${next.event}` : ""}{!next.tbd && <>. <TipOff to={gameTime(next)} /></>}</span>
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
