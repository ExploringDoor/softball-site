// Program history: the numbers, a timeline of eras, best seasons, coaches, dates.
import { useState } from "react";
import { historyIntro, eras } from "../data/history";
import { PageHead, Section, Stats, Empty, Source, More, Prose, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import { RetiredJerseys } from "../home/Own";
import { stateFinals } from "../data/titles";
import { programRecord, titleCounts, firstYear, knownSeasons, seasonsListed, headCoaches, momentsInOrder, recText, printed, asOfWords, dots, plural, MONTHS } from "../lib/derive";

const share = (s) => s.w / Math.max(1, s.w + s.l + (s.t || 0));
const pic = (p, tall) => p && p.src && <Figure p={p} tall={tall} />;
const FIRST = 10; // dates shown before the button: the timeline above already tells the story

export default function HistoryPage() {
  const p = programRecord(), counts = titleCounts(), dates = momentsInOrder(), coaches = headCoaches();
  const [allDates, setAllDates] = useState(false);
  const shownDates = allDates || dates.length < FIRST + 3 ? dates : dates.slice(0, FIRST);
  // A 6-0 winter is not set beside 34-2: seasons of 15 games or more come first, and the short
  // ones only fill the list when there are not five of those.
  const long = knownSeasons.filter((s) => s.w + s.l + (s.t || 0) >= 15);
  const best = [...(long.length >= 5 ? long : knownSeasons)].sort((a, b) => share(b) - share(a) || b.w - a.w || (b.finish ? 1 : 0) - (a.finish ? 1 : 0)).slice(0, 5);
  const kinds = counts.filter((c) => !c.minor);
  return (
    <>
      <PageHead id="history" kicker={firstYear() ? `Since ${firstYear()}` : undefined} title="Program History" sub={historyIntro || undefined} />
      {(p.w > 0 || counts.length > 0) && (
        <Section>
          <Stats items={[
            // A win total in big type only when a source prints it (programBase). A sum is the small line.
            p.printed && { n: p.w.toLocaleString(), label: p.label },
            ...kinds.slice(0, p.printed ? 2 : 3).map((c) => ({ n: c.n, label: c.n === 1 ? c.one : c.plural })),
            { n: stateFinals.n, label: "State finals played" },
          ]} />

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
      <RetiredJerseys className="field" />
      {(best.length > 0 || coaches.length > 0) && (
        <Section>
          <div className={best.length && coaches.length ? "cols-even" : undefined}>
            {best.length > 0 && <div><h2 className="h2 list-head">{knownSeasons.length < seasonsListed() - 1 ? `Best records since ${knownSeasons[0].season}` : "Best seasons"}</h2><div className="rows">{best.map((s) => <div className="row" key={s.season}><div className="row-main"><div className="row-title">{s.season}</div><div className="row-meta">{dots([s.coach, s.finish])}</div></div><div className="row-end">{recText(s)}</div></div>)}</div></div>}
            {coaches.length > 0 && <div><h2 className="h2 list-head">Head coaches</h2><div className="rows">{coaches.map((c) => <div className="row" key={c.name + c.years}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{whole(dots([c.years, c.current && printed(c) && asOfWords("Record through ", "short")]))}</div></div>{printed(c) && <div className="row-end">{recText(c)}</div>}</div>)}</div></div>}
          </div>
        </Section>
      )}
      {dates.length > 0 && (
        <Section title="Dates to remember">
          <div className="rows two">
            {shownDates.map((m) => (
              <div className="row top" key={`${m.month}-${m.day}-${m.year}`}>
                <div className="row-date"><b>{m.day}</b><span>{MONTHS[m.month - 1].slice(0, 3)}</span></div>
                <div className="row-main">{whole(m.text)} <span className="muted">{m.year}</span>{pic(m.photo, 300)}</div>
              </div>
            ))}
          </div>
          {shownDates.length < dates.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAllDates(true)}>Show all {plural(dates.length, "date")}</button></div>}
        </Section>
      )}
      <More items={[["Championships", "/championships"], ["The Invitational", "/invitational"], ["Every season", "/seasons"], ["Playoff games", "/playoffs"], ["Record book", "/records"], ["1,000 point club", "/thousand"], ["Honors", "/honors"], ["All time greats", "/alumni"], ["Past rosters", "/rosters"], ["Head to head", "/rivalry"], ["Who wore it", "/jerseys"]]} />
    </>
  );
}
