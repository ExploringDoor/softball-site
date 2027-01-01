// THE FIRST SCREEN. A plain team site opening: the program's name in strong type with the school's
// mark hanging from the top bar, one true line, the best real photo whole, and the last result and
// the next game as two lines of type. Nothing here is a fact typed by hand: the title count comes
// from titles.js and the two lines from schedule.js.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Go } from "../shared/ui";
import { lastResult, nextGame, seasonRecord, recText, outcome, hasScore, fmt, fmtTime, gameTime, versus, placeOf, where, titlesOf, plural } from "../lib/derive";
import "./hero.css";

const day = { weekday: "long", month: "short", day: "numeric" };
// "2 days, 5 hours to tip off", counted in the school's own time. It moves once a minute.
function Until({ to }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  if (s === 0) return null;
  return <span className="hero-until" role="timer">{(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off</span>;
}

export default function Hero() {
  const h = site.hero, last = lastResult(), next = nextGame(), rec = seasonRecord();
  const state = titlesOf("state").length, national = titlesOf("national");
  const o = last && outcome(last);
  return (
    <header className="hero">
      <div className="hero-top">
        <div className="hero-words">
          <p className="label hero-place">{h.place}</p>
          <h1 className="hero-name">{h.name.map((part) => <span key={part}>{part}</span>)}</h1>
          <p className="hero-sub">{h.sub}</p>
          <p className="hero-line">
            <a href="/championships">{plural(state, "state championship")}</a>, the most of any boys program in Ohio.
            {national.length > 0 && <> National champions, {national.map((t) => t.year).join(" and ")}.</>}
          </p>
        </div>
        <figure className="hero-photo">
          <img src={h.photo} width={h.w} height={h.h} alt={h.alt} />
          <figcaption>{h.caption}</figcaption>
        </figure>
      </div>
      <div className="hero-live field">
        <div className="wrap">
          {last && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Final, {fmt(last.iso, { month: "short", day: "numeric" })}</span>
              <b>{hasScore(last)
                ? (o === "L" ? `${last.opp} ${last.result.them}, ${site.schoolShort} ${last.result.us}` : `${site.schoolShort} ${last.result.us}, ${last.opp} ${last.result.them}`)
                : `${site.schoolShort} ${{ W: "beat", L: "lost to", T: "tied" }[o]} ${last.opp}`}</b>
              <span>{recText(rec)} this season</span>
            </Go>
          )}
          {next && (
            <Go to="/schedule" className="hero-row">
              <span className="label">Next game</span>
              <b>{versus(next)} {next.opp}</b>
              <span>{fmt(next.iso, day)}, {next.tbd ? "time TBA" : fmtTime(next.iso)}{placeOf(next) && placeOf(next) !== where(next) ? `, ${placeOf(next)}` : ""}{!next.tbd && <>. <Until to={gameTime(next)} /></>}</span>
            </Go>
          )}
        </div>
      </div>
    </header>
  );
}
