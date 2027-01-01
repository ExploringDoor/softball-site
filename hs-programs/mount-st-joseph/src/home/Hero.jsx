// THE FIRST SCREEN. No photo and no logo file may be used for this program (the school's picture hosts refuse
// automated reading), so it is what the brief asks for in that case: a solid field of the school purple, the
// name in the display type, one true line, and the season as lines of type. Nothing is drawn.
// The record, the last result and the next game are worked out from schedule.js, so they move by themselves.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Go } from "../shared/ui";
import { seasonRecord, recText, lastResult, nextGame, outcome, scoreText, fmt, fmtTime, versus, placeOf, gameTime, titlesOf, plural } from "../lib/derive";
import { headCoach } from "../data/coaches";
import { coachWins } from "../lib/program";
import "./hero.css";

const day = { weekday: "short", month: "short", day: "numeric" };

// "1 day, 3 hours to tip off", in words. It is a line of type, not a scoreboard.
function ToTip({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const m = Math.floor((to - now) / 60000);
  if (m <= 0) return null;
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return <small role="timer">{(d ? [plural(d, "day"), h > 0 && plural(h, "hour")] : [h > 0 && plural(h, "hour"), plural(m % 60, "minute")]).filter(Boolean).join(", ")} to tip off</small>;
}

export default function Hero() {
  const rec = seasonRecord(), last = lastResult(), next = nextGame();
  const bclt = titlesOf("bclt").length, miaa = titlesOf("miaa").length;
  // A round number of wins the head coach reached this season (900, say) takes the line under the name.
  const hit = coachWins().reached.slice(-1)[0];
  const won = last && { W: "Beat", L: "Lost to", T: "Tied" }[outcome(last)];
  return (
    <header className="hero field">
      <div className="wrap hero-in">
        <div className="hero-id">
          <p className="label">{site.hero.place}</p>
          <h1 className="hero-name">{site.schoolShort} <small>{site.mascot} Basketball</small></h1>
          {hit
            ? <p className="hero-line">Win {hit.n} for head coach {headCoach.name} came on {fmt(hit.game.iso, { month: "long", day: "numeric", year: "numeric" })}. Every one of them has come at the Mount.</p>
            : <p className="hero-line">{bclt} Baltimore Catholic League Tournament titles. {miaa} MIAA&nbsp;A Conference titles.</p>}
        </div>
        <div className="hero-now">
          {rec.played > 0 && (
            <Go to="/schedule" className="hero-row">
              <span className="label">{site.season}</span>
              <b>{recText(rec)}</b>
              {rec.conf.w + rec.conf.l > 0 && <small>{recText(rec.conf)} in the {site.leagueShort}</small>}
            </Go>
          )}
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Last game</span>
              <b>{won} {last.opp}{scoreText(last) ? `, ${scoreText(last)}` : ""}</b>
              <small>{fmt(last.iso, day)}{last.event ? `, ${last.event}` : ""}</small>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game</span>
              <b>{versus(next)} {next.opp}</b>
              <small>{fmt(next.iso, day)}{next.tbd ? ", time TBA" : `, ${fmtTime(next.iso)}`}{placeOf(next) ? `, ${placeOf(next)}` : ""}</small>
              {!next.tbd && <ToTip to={gameTime(next)} />}
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
