// Program history: the numbers, a timeline of eras, and the dated moments.
import { site } from "../data/site";
import { historyIntro, eras } from "../data/history";
import { coachHistory } from "../data/coaches";
import { seasons } from "../data/seasons";
import { PageHead, Section, Stats, Empty } from "../shared/ui";
import { programRecord, titleCounts, firstYear, knownSeasons, momentsInOrder, MONTHS, pageOn } from "../lib/derive";

export default function HistoryPage() {
  const p = knownSeasons.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l, seasons: a.seasons + 1 }), { w: 0, l: 0, seasons: 0 });
  const counts = titleCounts();
  const fy = firstYear();
  const league = counts.find((c) => c.key === "league"), state = counts.find((c) => c.key === "state");
  const stats = [
    league && { n: String(league.n), label: league.plural },
    state && { n: String(state.n), label: state.plural },
    { n: "964", label: "League wins since 1920" },
    seasons.length > 0 && { n: String(seasons.length + 1), label: "Seasons in the league" },
  ].filter(Boolean).slice(0, 4);
  const best = [...knownSeasons].filter((s) => s.w + s.l >= 20).sort((a, b) => b.w / (b.w + b.l) - a.w / (a.w + a.l)).slice(0, 8);
  const dates = momentsInOrder();
  return (
    <>
      <PageHead id="history" kicker={fy ? `Since ${fy}` : "The program"} title="Program History" sub={historyIntro || undefined} />
      {stats.length > 0 && <Section><Stats items={stats} className={stats.length < 4 ? "two" : ""} /><p className="small muted" style={{ marginTop: 10 }}>Catholic League regular season record 964-457 from 1920 through 2025-26, counted from the league standings. Overall records are on file for {p.seasons} seasons: {p.w.toLocaleString()}-{p.l.toLocaleString()}.</p></Section>}
      <Section title="The timeline">
        {eras.length === 0 ? <Empty title="The story posts here">The written history of the program is still being researched.</Empty> : (
          <div className="timeline">
            {eras.map((e) => (
              <div className="era" key={e.years}>
                <div className="era-years">{e.years}</div>
                <div className="era-main">
                  <h3 className="h2">{e.title}</h3>
                  {e.photo && <figure className="era-photo"><img src={e.photo.src} alt={e.photo.alt} loading="lazy" /><figcaption>{e.photo.caption}</figcaption></figure>}
                  <div className="prose" style={{ marginTop: 10 }}>{(e.text || []).map((t) => <p key={t}>{t}</p>)}</div>
                  {(e.points || []).length > 0 && (
                    <ul className="era-points">
                      {e.points.map((pt) => <li key={pt.year + pt.text}><b>{pt.year}</b><span>{pt.text}</span></li>)}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
      {(best.length > 0 || coachHistory.length > 0) && (
        <Section>
          <div className="cols-even">
            {best.length > 0 && (
              <div>
                <h2 className="h2" style={{ marginBottom: 16 }}>Best records on file</h2>
                <div className="rows">
                  {best.map((s) => <div className="row" key={s.season}><div className="row-main"><div className="row-title">{s.season}</div><div className="row-meta">{[s.coach, s.finish].filter(Boolean).join(". ")}</div></div><div className="row-end">{s.w}-{s.l}</div></div>)}
                </div>
              </div>
            )}
            {coachHistory.length > 0 && (
              <div>
                <h2 className="h2" style={{ marginBottom: 16 }}>Head coaches</h2>
                <div className="rows">
                  {[...coachHistory].reverse().slice(0, 8).map((c) => <div className="row" key={c.name}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{c.years}</div></div><div className="row-end">{Number.isFinite(c.w) ? `${c.w}-${c.l}` : ""}</div></div>)}
                </div>
              </div>
            )}
          </div>
        </Section>
      )}
      {dates.length > 0 && (
        <Section title="Dates to remember">
          <div className="rows">
            {dates.map((m) => (
              <div className="row" key={`${m.month}-${m.day}-${m.year}`}>
                <div className="row-date" style={{ width: 64 }}><span>{MONTHS[m.month - 1].slice(0, 3)}</span><b>{m.day}</b><span>{m.year}</span></div>
                <div className="row-main" style={{ fontSize: 16.5 }}>{m.text}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          {pageOn("championships") && <a className="btn" href="/championships">Championships</a>}
          {pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}
          {pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}
          {pageOn("playoffs") && <a className="btn btn-line" href="/playoffs">Every playoff game</a>}
          {pageOn("honors") && <a className="btn btn-line" href="/honors">All-Catholic and honors</a>}
          {pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}
        </div>
      </Section>
    </>
  );
}
