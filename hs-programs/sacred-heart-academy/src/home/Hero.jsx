// THE FIRST SCREEN. The program's name in plain strong type on a solid field of the school navy, one
// true line, and the season as lines of type. No photo that may be used shows the team, and no logo
// file may be used, so neither is drawn: the school's wordmark stands in the bar above.
// The record, the latest result and the next game come from schedule.js and move by themselves.
// A photo named in site.hero.photoWide would stand whole beside the words.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Go } from "../shared/ui";
import { seasonRecord, recText, lastResult, lastLabel, nextGame, outcome, scoreText, fmt, fmtTime, versus, placeOf, where, gameTime, titlesOf, plural } from "../lib/derive";
import "./hero.css";

const day = { weekday: "short", month: "short", day: "numeric" };

// "1 day, 3 hours to tip off", in words.
function ToTip({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const m = Math.floor((to - now) / 60000);
  if (m <= 0) return null;
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return <small role="timer">{(d ? [plural(d, "day"), h > 0 && plural(h, "hour")] : [h > 0 && plural(h, "hour"), (m % 60 > 0 || h === 0) && plural(m % 60, "minute")]).filter(Boolean).join(", ")} to tip off</small>;
}

export default function Hero() {
  const h = site.hero || {}, rec = seasonRecord(), last = lastResult(), next = nextGame();
  const state = titlesOf("state"), years = state.map((t) => t.year);
  const won = last && { W: "Beat", L: "Lost to", T: "Tied" }[outcome(last)];
  const spot = next && (placeOf(next) && placeOf(next) !== where(next) ? placeOf(next) : "");
  return (
    <header className={`hero field${h.photoWide ? "" : " no-photo"}`}>
      <div className="hero-in">
        <div className="hero-words">
          <p className="label">{h.place}</p>
          <h1 className="hero-name">{site.schoolShort} <small>{site.mascot} {site.sport}</small></h1>
          {state.length > 0 && <p className="hero-line"><Go to="/championships">{plural(state.length, "state championship")}</Go><span>{years.slice(0, -1).join(", ")} and {years[years.length - 1]}</span></p>}
          <div className="hero-now">
            {rec.played > 0 && (
              <Go to="/schedule" className="hero-row">
                <span className="label">{site.season}</span>
                <b>{recText(rec)}</b>
                {rec.conf.w + rec.conf.l > 0 && <small>{recText(rec.conf)} in {site.leagueShort}</small>}
              </Go>
            )}
            {last && (
              <Go to="/schedule" className="hero-row">
                <span className="label">{lastLabel()}</span>
                <b>{won} {last.opp}{scoreText(last) ? `, ${scoreText(last)}` : ""}</b>
                <small>{fmt(last.iso, day)}</small>
              </Go>
            )}
            {next && (
              <Go to="/schedule" className="hero-row">
                <span className="label">Next game</span>
                <b>{versus(next)} {next.opp}</b>
                <small>{fmt(next.iso, day)}{next.tbd ? ", time TBA" : `, ${fmtTime(next.iso)}`}{spot ? `, ${spot}` : ""}</small>
                {!next.tbd && <ToTip to={gameTime(next)} />}
              </Go>
            )}
          </div>
        </div>
        {h.photoWide && (
          <figure className="hero-photo">
            <img src={h.photoWide} alt={h.alt || ""} width="1050" height="642" />
            {h.caption && <figcaption>{h.caption}</figcaption>}
          </figure>
        )}
      </div>
    </header>
  );
}
