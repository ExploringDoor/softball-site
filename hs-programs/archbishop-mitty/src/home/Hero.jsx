// THE FIRST SCREEN: the black bar with the round AM mark, the name, one true line, this year's team, the last result.
// The picture is the school's own of December 2026 and shows whole. The record line is worked out from schedule.js.
import { site } from "../data/site";
import { Go, whole } from "../shared/ui";
import { lastResult, lastLabel, outcome, scoreText, seasonRecord, recText, fmt } from "../lib/derive";
import "./hero.css";

export default function Hero() {
  const h = site.hero, last = lastResult();
  const ot = last && last.result.ot ? (last.result.ot > 1 ? ` (${last.result.ot}OT)` : " (OT)") : "";
  return (
    <header className="hero deep">
      <div className="wrap hero-in">
        <div className="hero-words">
          <h1 className="hero-name">{site.schoolShort}<small>{site.sport}</small></h1>
          <p className="hero-line">{whole(h.line)}</p>
          {last && (
            <Go to="/schedule" className="hero-last">
              <span>{lastLabel()}</span>
              <b>{{ W: "Beat", L: "Lost to", T: "Tied" }[outcome(last)]} {last.opp}{scoreText(last) ? ` ${scoreText(last)}` : ""}{ot}</b>
              <small>{fmt(last.iso, { month: "long", day: "numeric" })}. {recText(seasonRecord())} this season</small>
            </Go>
          )}
        </div>
        <figure className="hero-photo">
          <img src={h.photo} width={h.w} height={h.h} alt={h.alt} />
          <figcaption>{whole(h.caption)}</figcaption>
        </figure>
      </div>
    </header>
  );
}
