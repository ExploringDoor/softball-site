// Program history: the numbers, a timeline of eras, best seasons, coaches, dates.
import { historyIntro, eras, eraRecord } from "../data/history";
import { PageHead, Section, Stats, Empty, Source, More, Prose, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import { programRecord, titleCounts, firstYear, knownSeasons, seasonsListed, headCoaches, momentsInOrder, recText, lastResult, fmt, MONTHS } from "../lib/derive";

const share = (s) => s.w / Math.max(1, s.w + s.l + (s.t || 0));
const pic = (p, tall) => p && p.src && <Figure p={p} tall={tall} />;

export default function HistoryPage() {
  const p = programRecord(), counts = titleCounts(), dates = momentsInOrder(), coaches = headCoaches(), listed = seasonsListed();
  const best = [...knownSeasons].sort((a, b) => share(b) - share(a) || b.w - a.w).slice(0, 5);
  // The big number is a total a source prints. A sum of our own with seasons missing is the small line under it.
  const era = !p.whole && eraRecord ? eraRecord : null, last = lastResult();
  const asOf = last ? fmt(last.iso, { month: "long", day: "numeric", year: "numeric" }) : "";
  const earlier = era ? knownSeasons.filter((s) => s.season < era.from).length : 0;
  return (
    <>
      <PageHead id="history" kicker={firstYear() ? `Since ${firstYear()}` : undefined} title="Program History" sub={historyIntro || undefined} />
      {(p.w > 0 || counts.length > 0) && (
        <Section>
          <Stats items={[
            era ? { n: recText(era), label: `${era.from} through ${era.through}` } : p.whole && p.w > 0 && { n: p.w.toLocaleString(), label: p.label },
            ...counts.slice(0, 2).map((c) => ({ n: c.n, label: c.n === 1 ? c.one : c.plural })),
            listed > 0 && { n: listed, label: "Seasons listed" },
          ]} />
          {era
            ? <Source>{`${recText(era)} from ${era.from} through ${era.through} is the total ${era.by} prints. With the ${earlier} earlier seasons that have a known record and this season${asOf ? ` through ${asOf}` : ""}, the seasons on this site add up to ${recText(p)}.`}</Source>
            : p.w > 0 && <Source>{[`${recText(p)} ${p.when}${asOf ? `, through ${asOf}` : ""}.`, p.note].filter(Boolean).join(" ")}</Source>}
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
      {(best.length > 0 || coaches.length > 0) && (
        <Section>
          <div className={best.length && coaches.length ? "cols-even" : undefined}>
            {best.length > 0 && <div><h2 className="h2 list-head">Best seasons</h2><div className="rows">{best.map((s) => <div className="row" key={s.season}><div className="row-main"><div className="row-title">{s.season}</div><div className="row-meta">{[s.coach, s.finish].filter(Boolean).join(". ")}</div></div><div className="row-end">{recText(s)}</div></div>)}</div></div>}
            {coaches.length > 0 && <div><h2 className="h2 list-head">Head coaches</h2><div className="rows">{coaches.map((c) => <div className="row" key={c.name + c.years}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{whole(c.years)}{c.current && Number.isFinite(c.w) && asOf ? `. Record through ${asOf}` : ""}</div></div>{Number.isFinite(c.w) && <div className="row-end">{recText(c)}</div>}</div>)}</div></div>}
          </div>
        </Section>
      )}
      {dates.length > 0 && (
        <Section title="Dates to remember">
          <div className="rows two">
            {dates.map((m) => (
              <div className="row top" key={`${m.month}-${m.day}-${m.year}`}>
                <div className="row-date"><b>{m.day}</b><span>{MONTHS[m.month - 1].slice(0, 3)}</span></div>
                <div className="row-main">{whole(m.text)} <span className="muted">{m.year}</span>{pic(m.photo, 300)}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      <More items={[["Championships", "/championships"], ["Every season", "/seasons"], ["Every playoff game", "/playoffs"], ["Record book", "/records"], ["1,000 point club", "/thousand"], ["Honors", "/honors"], ["All time greats", "/alumni"], ["Past rosters", "/rosters"], ["Head to head", "/rivalry"], ["Who wore it", "/jerseys"]]} />
    </>
  );
}
