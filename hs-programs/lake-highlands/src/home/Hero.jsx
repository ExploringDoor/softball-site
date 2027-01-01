// THE FIRST SCREEN. A real photo (the 2023 state champions with the trophy, whole, never
// cropped), the school's crest big, the name in plain type, one true line, and this
// season as lines of type: the record, the next game with a live count, the latest result.
// Nothing here is typed: the record, the games and their labels come from schedule.js.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Logo, Go } from "../shared/ui";
import { nextGame, lastResult, lastLabel, seasonRecord, recText, fmt, fmtTime, gameTime, versus, outcome, hasScore, asOf, plural } from "../lib/derive";
import "./hero.css";

// "3 days, 20 hours to tip off", counted down once a minute.
function Until({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  if (s === 0) return <small role="timer">Tip off</small>;
  return <small role="timer">{(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off</small>;
}

export default function Hero() {
  const h = site.hero || {}, next = nextGame(), last = lastResult(), rec = seasonRecord();
  const league = rec.conf && rec.conf.w + rec.conf.l > 0 ? `${rec.conf.w}-${rec.conf.l} in ${site.league}` : "";
  const day = { weekday: "short", month: "short", day: "numeric" };
  return (
    <header className="hero field">
      <div className="hero-words">
        <div className="hero-id">
          <Logo className="hero-logo" />
          <div>
            <p className="hero-sport">{site.sport}, {site.town.split(",")[0]}</p>
            <h1 className="hero-name"><span>{site.schoolShort}</span> <span>{site.mascot}</span></h1>
            {h.line && <p className="hero-line">{h.line}</p>}
          </div>
        </div>
        <dl className="hero-now">
          {rec.played > 0 && (
            <Go to="/schedule" className="hero-row"><dt>{site.season}</dt><dd><b>{recText(rec)}</b>{league && <span>{league}</span>}<small>As of {asOf("short")}</small></dd></Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row"><dt>Next game</dt><dd><b>{versus(next)} {next.opp}</b><span>{fmt(next.iso, day)}{next.tbd ? "" : `, ${fmtTime(next.iso)}`}{next.site === "H" ? ", at home" : ""}</span>{!next.tbd && <Until to={gameTime(next)} />}</dd></Go>
          )}
          {last && (
            <Go to="/schedule" className="hero-row"><dt>{lastLabel()}</dt><dd><b>{hasScore(last) ? `${outcome(last)} ${last.result.us}-${last.result.them}` : outcome(last)}</b><span>{versus(last)} {last.opp}, {fmt(last.iso, { month: "short", day: "numeric" })}</span></dd></Go>
          )}
        </dl>
      </div>
      {h.photo && (
        <figure className="hero-photo">
          <img src={h.photo} width={h.w} height={h.h} alt={h.alt || ""} />
          {h.caption && <figcaption>{h.caption}</figcaption>}
        </figure>
      )}
    </header>
  );
}
