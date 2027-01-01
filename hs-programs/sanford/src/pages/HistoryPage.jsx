// Program history: the numbers, a timeline of eras, best seasons, coaches, dates.
import { historyIntro, eras, leagueRun } from "../data/history";
import { site } from "../data/site";
import { PageHead, Section, Stats, Empty, Source, More, Prose, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import { asOf } from "../lib/program";
import { useState } from "react";
import { titlesOf, programRecord, titleCounts, firstYear, knownSeasons, seasonsListed, headCoaches, momentsInOrder, recText, MONTHS } from "../lib/derive";

const share = (s) => s.w / Math.max(1, s.w + s.l + (s.t || 0));
const pic = (p, tall) => p && p.src && <Figure p={p} tall={tall} />;

export default function HistoryPage() {
  const p = programRecord(), counts = titleCounts(), dates = momentsInOrder(), coaches = headCoaches(), listed = seasonsListed();
  // Conference titles by year: every winter from the first one named to last season.
  const won = titlesOf("league"), years = new Set(won.map((t) => t.year)), lastYear = Number(site.season.slice(0, 4));
  const run = leagueRun && won.length ? Array.from({ length: lastYear - leagueRun.from + 1 }, (_, i) => leagueRun.from + i).map((year) => ({ year, won: years.has(year), unknown: leagueRun.unknown.includes(year) })) : [];
  let streak = 0; while (run[streak] && run[streak].won) streak++;
  const [allDates, setAllDates] = useState(false), FIRST = 8;
  const best = [...knownSeasons].sort((a, b) => share(b) - share(a) || b.w - a.w).slice(0, 5);
  return (
    <>
      <PageHead id="history" kicker={firstYear() ? `Since ${firstYear()}` : undefined} title="Program History" sub={historyIntro || undefined} />
      {(p.w > 0 || counts.length > 0) && (
        <Section>
          <Stats items={[
            p.w > 0 && { n: p.w.toLocaleString(), label: p.label },
            ...counts.slice(0, 2).map((c) => ({ n: c.n, label: c.n === 1 ? c.one : c.plural })),
            listed > 0 && { n: listed, label: "Seasons listed" },
          ]} />
          {p.w > 0 && <Source>{[`${recText(p)} ${p.when}, as of ${asOf(true)}.`, p.note].filter(Boolean).join(" ")}</Source>}
        </Section>
      )}
      <Section title="The timeline">
        {eras.length === 0 ? <Empty title="The story posts here">The written history of the program is still being researched.</Empty> : eras.map((e) => (
          <div className="era" key={e.years + e.title}>
            <div className="era-years">{e.years}</div>
            <div>
              <h3 className="h2">{e.title}</h3>
              <Prose className="era-text" text={e.text} />
              {pic(e.photo, 460)}
              {(e.points || []).length > 0 && <ul className={`era-points${e.points.some((pt) => String(pt.year).length > 5) ? " wide" : ""}`}>{e.points.map((pt) => <li key={pt.year + pt.text}><b>{pt.year}</b><span>{whole(pt.text)}</span></li>)}</ul>}
            </div>
          </div>
        ))}
      </Section>
      {run.length > 0 && (
        <Section title={`${won.length} conference titles, year by year`} className="paper">
          <p className="run-lead">Every winter from {leagueRun.from} to {lastYear}. A filled year is a conference title, {streak} of them in a row from {leagueRun.from}. An open year is one without a title, or one no page names.</p>
          <ol className="run" aria-label="Conference titles by year">
            {run.map((y) => <li key={y.year} className={y.won ? "won" : y.unknown ? "unknown" : "open"} aria-label={`${y.year}: ${y.won ? "conference title" : y.unknown ? "not found" : "no title"}`}><b aria-hidden="true">{`’${String(y.year).slice(2)}`}</b></li>)}
          </ol>
          <Source>1983 to 2003 as printed in a December 2003 tournament program, which fits the school calling 1986 the fourth straight. From 2006 on: first in the conference table on MaxPreps, with 2006 shared. No page names 2004 or 2005.</Source>
        </Section>
      )}
      {(best.length > 0 || coaches.length > 0) && (
        <Section>
          <div className={best.length && coaches.length ? "cols-even" : undefined}>
            {best.length > 0 && <div><h2 className="h2 list-head">Best seasons</h2><div className="rows">{best.map((s) => <div className="row" key={s.season}><div className="row-main"><div className="row-title">{s.season}</div><div className="row-meta">{[s.coach, s.finish].filter(Boolean).join(". ")}</div></div><div className="row-end">{recText(s)}</div></div>)}</div></div>}
            {coaches.length > 0 && <div><h2 className="h2 list-head">Head coaches</h2><div className="rows">{coaches.map((c) => <div className="row" key={c.name + c.years}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{whole(c.years)}</div></div>{Number.isFinite(c.w) && <div className="row-end">{recText(c)}</div>}</div>)}</div></div>}
          </div>
        </Section>
      )}
      {dates.length > 0 && (
        <Section title="Dates to remember">
          <div className="rows two">
            {(allDates ? dates : dates.slice(0, FIRST)).map((m) => (
              <div className="row top" key={`${m.month}-${m.day}-${m.year}`}>
                <div className="row-date"><b>{m.day}</b><span>{MONTHS[m.month - 1].slice(0, 3)}</span></div>
                <div className="row-main">{whole(m.text)} <span className="muted">{m.year}</span>{pic(m.photo, 300)}</div>
              </div>
            ))}
          </div>
          {!allDates && dates.length > FIRST && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAllDates(true)}>Show all {dates.length} dates</button></div>}
        </Section>
      )}
      <More items={[["Championships", "/championships"], ["Every season", "/seasons"], ["Every game since 2005", "/games"], ["Every playoff game", "/playoffs"], ["Record book", "/records"], ["1,000 point club", "/thousand"], ["Honors", "/honors"], ["All time greats", "/alumni"], ["Past rosters", "/rosters"], ["Head to head", "/rivalry"], ["Who wore it", "/jerseys"]]} />
    </>
  );
}
