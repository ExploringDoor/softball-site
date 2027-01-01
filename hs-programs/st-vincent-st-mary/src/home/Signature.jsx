// THE ONE SECTION ONLY THIS PROGRAM HAS: Coach Dru Joyce's wins, season by season, with his state
// titles marked. A plain bar chart inside the normal page style. It is on the home page and on the
// coach page. Every number is read from coaches.js, seasons.js, titles.js and schedule.js.
import { useState } from "react";
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { Section, Stats, Buttons, Source } from "../shared/ui";
import { Figure } from "../shared/photos";
import { coachRecord, seasonsInOrder, seasonRecord, titlesOf, lastResult, fmt, fmtDay, recText, plural, lastName } from "../lib/derive";

const long = { month: "long", day: "numeric", year: "numeric" };
const W = 640, H = 330, PAD = { l: 38, r: 6, t: 52, b: 40 }, TOP = 30;

export default function Signature({ className = "field", page = false }) {
  const c = headCoach, rec = coachRecord(), cur = seasonRecord(), last = lastResult();
  const [pick, setPick] = useState(null);
  if (!c || !rec) return null;
  const won = (level) => titlesOf(level).filter((t) => t.coach === c.name);
  const state = won("state"), national = won("national"), titleSeasons = new Set(state.map((t) => t.season));
  const rows = [
    ...seasonsInOrder.filter((s) => s.coach === c.name && Number.isFinite(s.w)).map((s) => ({ season: s.season, w: s.w, l: s.l, title: titleSeasons.has(s.season), end: s.finish || s.postseason })),
    ...(cur.played ? [{ season: site.season, w: cur.w, l: cur.l, live: true, end: "In progress" }] : []),
  ];
  const step = (W - PAD.l - PAD.r) / rows.length, bw = Math.max(6, step - 5), y = (w) => PAD.t + (H - PAD.t - PAD.b) * (1 - w / TOP);
  const base = c.careerBase, since = rec.w - base.w, mark = (c.milestones || []).slice(-1)[0];
  const shown = pick == null ? null : rows[pick];
  const photo = c.wide && c.wide.src ? c.wide : null;
  return (
    <Section className={`coach-wins ${className}`} kicker={page ? undefined : `Coach ${c.name}`} title={`${rec.w.toLocaleString()} wins, every one at ${site.schoolShort}`}>
      <div className="wins-grid">
        <div>
          <p className="lede">{mark && `Win ${mark.n} came on ${fmtDay(mark.date, long)}. ${mark.text}`} {since > 0 ? `He has ${plural(since, "more win")} since, as of ${last ? fmt(last.iso, long) : "the latest final"}.` : ""}</p>
          <Stats className="compact pairs" items={[
            { n: rec.w, label: "Career wins" },
            { n: state.length, label: "State titles as head coach" },
            national.length > 0 && { n: national.map((t) => t.year).join(", "), label: "National champions" },
            { n: rows.length, label: `Seasons, ${rows[0].season} to today` },
          ]} />
          {!page && <Buttons plain small items={[[`Coach ${lastName(c.name)}`, "/coach"], ["Every season", "/seasons"]]} />}
          {!page && photo && <Figure p={photo} tall={420} />}
        </div>
        <div className="wins-chart">
          <h3 className="h3">Wins by season</h3>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wins in each of ${rows.length} seasons under ${c.name}. State title seasons: ${state.map((t) => t.year).join(", ")}.`}>
            {[10, 20, 30].map((n) => <g key={n}><line className="grid" x1={PAD.l} x2={W - PAD.r} y1={y(n)} y2={y(n)} /><text className="axis" x={PAD.l - 8} y={y(n) + 6} textAnchor="end">{n}</text></g>)}
            <line className="floor" x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} />
            {rows.map((r, i) => {
              const x = PAD.l + i * step + (step - bw) / 2;
              return (
                <g key={r.season} className={`bar-g${r.title ? " title" : ""}${r.live ? " live" : ""}${pick === i ? " on" : ""}`} onMouseEnter={() => setPick(i)} onClick={() => setPick(i)}>
                  <rect className="hit" x={PAD.l + i * step} y={PAD.t - 20} width={step} height={H - PAD.t - PAD.b + 20} />
                  <rect className="col" x={x} y={y(r.w)} width={bw} height={y(0) - y(r.w)} />
                  {r.title && <text className="flag" x={x + bw / 2} y={y(r.w) - 7 - (i > 0 && rows[i - 1].title ? 20 : 0)} textAnchor="middle">{`'${r.season.slice(5)}`}</text>}
                  {(i % 5 === 0 || i === rows.length - 1) && <text className="axis" x={x + bw / 2} y={H - 12} textAnchor="middle">{r.season.slice(0, 4)}</text>}
                </g>
              );
            })}
          </svg>
          <p className="wins-read" aria-live="polite">
            {shown ? <><b>{shown.season}: {recText(shown)}</b>{shown.end ? `. ${shown.end}` : ""}</> : <>Gold bars are the {plural(state.length, "state title season")}: {state.map((t) => t.year).join(", ")}. Tap a bar to read that season.</>}
          </p>
          <Source>Season records are the OHSAA's and MaxPreps', as listed on the Every Season page. The career total is the school's own count.</Source>
        </div>
      </div>
    </Section>
  );
}
