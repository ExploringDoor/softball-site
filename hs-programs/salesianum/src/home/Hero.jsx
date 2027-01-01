// THE FIRST SCREEN. The school mark, the program name, one true line, the school's own picture
// of its first state champions shown whole, and the last result and the next game as lines of
// type. The words are in site.hero, the results come from schedule.js.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Go, Result } from "../shared/ui";
import { fmt, fmtTime, gameTime, nextGame, lastResult, seasonRecord, recText, versus, placeOf, plural } from "../lib/derive";
import "./hero.css";

// "8 days, 3 hours to tip", refreshed twice a minute.
function ToTip({ at }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((at - now) / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  if (s === 0) return <span role="timer">Under way</span>;
  return <span role="timer">{(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip</span>;
}

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const day = (g) => fmt(g.iso, { weekday: "short", month: "short", day: "numeric" });
  return (
    <header className="hero paper">
      <div className="wrap hero-in">
        <div className="hero-id">
          <img className="hero-logo" src={h.logo} alt={`${site.school} logo`} width="1000" height="700" />
          <div>
            <h1 className="hero-name" aria-label={site.siteName}><span className="phrase">{site.mascot}</span> <span className="phrase">Basketball</span></h1>
            {h.line && <p className="hero-line">{h.line}</p>}
          </div>
        </div>
        <figure className="hero-photo">
          <img src={h.photo} alt={h.alt || ""} width={h.w} height={h.h} />
          {h.caption && <figcaption>{h.caption}</figcaption>}
        </figure>
        <div className="hero-live">
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Last game, {day(last)}</span>
              <span className="hero-main"><Result g={last} /> {versus(last)} {last.opp}</span>
              <span className="hero-sub">{recText(rec)} this season{last.event ? `. ${last.event}` : ""}</span>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game, {day(next)}</span>
              <span className="hero-main">{versus(next)} {next.opp}</span>
              <span className="hero-sub">{next.tbd ? "Time to be announced" : fmtTime(next.iso)}{placeOf(next) ? `, ${placeOf(next)}` : ""}{!next.tbd && <>. <ToTip at={gameTime(next)} /></>}</span>
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
