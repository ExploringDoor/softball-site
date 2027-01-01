// THE FIRST SCREEN. The best real photo the school has published (the team in the old gym, whole),
// the real logo, the program's name in plain strong type, one true line, and the last result and
// the next game as lines of type with a running clock. Nothing else.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Logo, Go, whole } from "../shared/ui";
import { fmt, fmtTime, nextGame, lastResult, seasonRecord, recText, outcome, scoreText, versus, gameTime, placeOf, where, plural } from "../lib/derive";
import "./hero.css";

const short = { month: "short", day: "numeric" };

// "2 days, 3 hours to tip off", counted down every half minute.
function Until({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  if (s === 0) return null;
  return <span className="hero-until" role="timer">{(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off</span>;
}

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const o = last ? outcome(last) : "";
  return (
    <header className="hero paper">
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" alt={`${site.schoolShort} athletics logo`} />
          <div>
            <div className="label">{site.sport}</div>
            <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot}</span></h1>
          </div>
        </div>
        {h.line && <p className="hero-line">{whole(h.line)}</p>}
        <div className="hero-now">
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Last game</span>
              <span className="hero-fact"><b className={o === "W" ? "win" : o === "L" ? "loss" : ""}>{o}</b> <b>{scoreText(last)}</b> {versus(last)} {last.opp}<small>{fmt(last.iso, short)}. {recText(rec)} this season</small></span>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game</span>
              <span className="hero-fact">{versus(next) === "at" ? "At" : "Vs"} <b>{next.opp}</b><small>{fmt(next.iso, { weekday: "long", month: "short", day: "numeric" })}{next.tbd ? ", time TBA" : `, ${fmtTime(next.iso)}`}{placeOf(next) && placeOf(next) !== where(next) ? `, ${placeOf(next)}` : ""}{!next.tbd && <>. <Until to={gameTime(next)} /></>}</small></span>
            </Go>
          )}
        </div>
      </div>
      <figure className="hero-photo">
        <img src={h.photoWide} width={h.w} height={h.h} alt={h.alt || ""} />
        {h.caption && <figcaption>{h.caption}</figcaption>}
      </figure>
    </header>
  );
}
