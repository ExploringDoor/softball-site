// Program history: the numbers, a timeline of eras, best seasons, coaches, dates.
import { historyIntro, eras } from "../data/history";
import { PageHead, Section, Stats, Empty, Source, More, Prose, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import Signature from "../home/Signature";
import { programRecord, titleCounts, firstYear, knownSeasons, seasonsListed, headCoaches, momentsInOrder, recText, MONTHS, finals, fmtDay, dayOf, plural } from "../lib/derive";

const share = (s) => s.w / Math.max(1, s.w + s.l + (s.t || 0));
const pic = (p, tall) => p && p.src && <Figure p={p} tall={tall} />;

export default function HistoryPage() {
  const p = programRecord(), counts = titleCounts(), dates = momentsInOrder(), coaches = headCoaches(), listed = seasonsListed();
  const shaky = knownSeasons.filter((s) => s.disputed).map((s) => s.season).join(" and ");
  // The total includes this season, so it carries the date of the last result counted.
  const lastFinal = finals().slice(-1)[0], asOf = lastFinal ? `, through ${fmtDay(dayOf(lastFinal.iso))}` : "";
  const best = [...knownSeasons].sort((a, b) => share(b) - share(a) || b.w - a.w).slice(0, 5);
  return (
    <>
      <PageHead id="history" kicker={firstYear() ? `Since ${firstYear()}` : undefined} title="Program History" sub={historyIntro || undefined} />
      {(p.w > 0 || counts.length > 0) && (
        <Section>
          <Stats items={[
            !shaky && p.w > 0 && { n: p.w.toLocaleString(), label: p.label },
            shaky && knownSeasons.length > 0 && { n: knownSeasons.filter((s) => s.w >= 30).length, label: "30 win seasons" },
            ...counts.filter((c) => c.big !== false).slice(0, 2).map((c) => ({ n: c.n, label: c.n === 1 ? c.one : c.plural })),
            listed > 0 && { n: listed, label: "Seasons listed" },
          ]} />
          {p.w > 0 && <Source>{[shaky ? `${recText(p)} in the ${plural(knownSeasons.length, "season")} with a known record and this one${asOf}.` : `${recText(p)} ${p.when}${asOf}.`, !shaky && p.note, shaky && `${shaky} are printed two ways by the sources.`].filter(Boolean).join(" ")}</Source>}
        </Section>
      )}
      <Signature className="field" home={false} />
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
            {coaches.length > 0 && <div><h2 className="h2 list-head">Head coaches</h2><div className="rows">{coaches.map((c) => <div className="row" key={c.name + c.years}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{whole(c.years)}</div></div>{Number.isFinite(c.w) ? <div className="row-end">{recText(c)}</div> : c.shown ? <div className="row-end small">{c.shown}</div> : null}</div>)}</div></div>}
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
