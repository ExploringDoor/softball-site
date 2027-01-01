// THE FIRST SCREEN. The one real team photo the school publishes, shown whole, with the school's
// athletics monogram, the program's name, one true line, and the latest result and the next game as
// two lines of type. Nothing else. Everything it prints comes from src/data.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Logo, whole } from "../shared/ui";
import { lastResult, lastLabel, nextGame, outcome, scoreText, versus, placeOf, seasonRecord, recText, fmt, fmtTime, gameTime, plural, pageOn } from "../lib/derive";
import "./hero.css";

// "4 days, 21 hours to tip off", kept current once a minute.
function TipOff({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return <small role="timer">{s === 0 ? "Tip off" : `${(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off`}</small>;
}

export default function Hero() {
  const h = site.hero || {}, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const Row = pageOn("schedule") ? "a" : "div", to = pageOn("schedule") ? { href: "/schedule" } : {};
  const o = last ? outcome(last) : "";
  return (
    <header className={`hero field${h.photo ? "" : " no-photo"}`}>
      {h.photo && (
        <figure className="hero-photo">
          <img src={h.photo} alt={h.alt || ""} width={h.w} height={h.h} />
          {h.caption && <figcaption>{whole(h.caption)}</figcaption>}
        </figure>
      )}
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <h1 className="hero-name"><span className="phrase">Orchard Lake</span> <span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot} Basketball</span></h1>
        </div>
        {h.line && <p className="hero-line">{whole(h.line)}</p>}
        {(last || next) && (
          <div className="hero-games">
            {last && (
              <Row className="hero-game" {...to}>
                <span className="label">{lastLabel()}, {fmt(last.iso, { month: "short", day: "numeric" })}</span>
                <b>{{ W: "Won", L: "Lost", T: "Tied" }[o]} {scoreText(last)} {versus(last)} {last.opp}</b>
                <small>{recText(rec)} this season</small>
              </Row>
            )}
            {next && (
              <Row className="hero-game" {...to}>
                <span className="label">Next game, {fmt(next.iso, { weekday: "short", month: "short", day: "numeric" })}</span>
                <b>{versus(next)} {next.opp}</b>
                <small>{next.tbd ? "Time TBA" : fmtTime(next.iso)}{placeOf(next) ? `, ${placeOf(next)}` : ""}</small>
                {!next.tbd && <TipOff to={gameTime(next)} />}
              </Row>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
