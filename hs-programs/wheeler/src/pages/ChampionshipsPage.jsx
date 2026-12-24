// Championships: the banner wall, then every title in a table.
import { useState } from "react";
import { site } from "../data/site";
import { titles, levels, deepRuns, roads, titleNotes, wallPhoto } from "../data/titles";
import { PageHead, Section, Stats, Empty, Filter, Banner } from "../shared/ui";
import { titlesOf, titleCounts, levelOf, pageOn, hasGames } from "../lib/derive";

export default function ChampionshipsPage() {
  const counts = titleCounts();
  const [level, setLevel] = useState("all");
  const rows = [...titles].filter((t) => level === "all" || t.level === level).sort((a, b) => b.year - a.year || levels.findIndex((l) => l.key === a.level) - levels.findIndex((l) => l.key === b.level));
  const topKey = counts.length > 1 ? counts[0].key : "";
  return (
    <>
      <PageHead id="championships" kicker="In the rafters" title="Championships" sub={counts.length ? `${counts.map((c) => `${c.n} ${c.n === 1 ? c.one : c.plural}`).join(", ")}.` : undefined} />
      {titles.length === 0 ? (
        <Section narrow><Empty title="Banners post here">Championships are listed once each one is confirmed against a source.</Empty></Section>
      ) : (
        <>
          <Section>
            <Stats items={counts.slice(0, 4).map((c) => ({ n: String(c.n), label: c.n === 1 ? c.one : c.plural }))} className={counts.length < 4 ? "two" : ""} />
          </Section>
          {counts.map((c) => (
            <Section key={c.key} kicker={`${c.n} ${c.n === 1 ? c.one : c.plural}`} title={c.label}>
              <div className="rafters">
                <div className="banners" style={{ "--banner-cols": Math.min(8, Math.max(6, c.n)) }}>
                  {titlesOf(c.key).map((t, i) => <Banner key={t.year} t={t} i={i} level={c} top={c.key === topKey} />)}
                </div>
              </div>
            </Section>
          ))}
          <Section title="Every title">
            {counts.length > 1 && <div className="tools"><Filter options={[["all", "All"], ...counts.map((c) => [c.key, c.short])]} value={level} onChange={setLevel} label="Level" /></div>}
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Year</th><th>Class</th><th className="num">Record</th><th>Coach</th><th>Title game</th></tr></thead>
                <tbody>
                  {rows.map((t) => (
                    <tr key={`${t.year}-${t.level}`}>
                      <td className="strong">{t.season && hasGames(t.season) && pageOn("seasons") ? <a href={`/season-${t.season}`}>{t.year}</a> : t.year}</td>
                      <td>{t.cls || levelOf(t.level).label}</td>
                      <td className="num">{t.record || ""}</td>
                      <td>{t.coach || ""}</td>
                      <td className="muted">{t.score ? `${t.score}${t.opponent ? ` over ${t.opponent}` : ""}${t.site ? `, ${t.site}` : ""}${t.date ? `, ${t.date}` : ""}` : t.note || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </>
      )}
      {roads && Object.keys(roads).length > 0 && (
        <Section title="The road to each title" kicker="Every state tournament game">
          <div className="roads">
            {[...titles].sort((a, b) => b.year - a.year).filter((t) => roads[t.year]).map((t) => (
              <div className={`road${t.photo ? " has-photo" : ""}`} key={t.year}>
                <div className="road-year"><b>{t.year}</b><span>{t.cls}</span></div>
                <ol>
                  {roads[t.year].map(([round, opp, score]) => <li key={round}><span>{round}</span><b>{opp}</b><em>{score}</em></li>)}
                </ol>
                {t.photo && (
                  <figure className="road-photo">
                    <img src={t.photo.src} alt={t.photo.alt} loading="lazy" width={t.photo.w} height={t.photo.h} />
                    <figcaption>{t.photo.caption}</figcaption>
                  </figure>
                )}
                {(t.more || []).length > 0 && (
                  <div className="road-more">
                    <h3 className="road-more-head">{t.year} title gallery <span>{t.more.length + (t.photo ? 1 : 0)} photos</span></h3>
                    {t.more.map((ph) => (
                      <figure key={ph.src}>
                        <img src={ph.src} alt={ph.alt} loading="lazy" width={ph.w} height={ph.h} />
                        <figcaption>{ph.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}
      {titleNotes && titleNotes.length > 0 && (
        <Section title="Also on the wall" narrow>
          {wallPhoto && wallPhoto.src && (
            <figure className="road-photo" style={{ marginBottom: 18 }}>
              <img src={wallPhoto.src} alt={wallPhoto.alt} loading="lazy" width={wallPhoto.w} height={wallPhoto.h} />
              <figcaption>{wallPhoto.caption}</figcaption>
            </figure>
          )}
          <ul className="plain">{titleNotes.map((n) => <li key={n}>{n}</li>)}</ul>
        </Section>
      )}
      {deepRuns.length > 0 && (
        <Section title="Deep runs" narrow>
          <div className="rows">
            {[...deepRuns].sort((a, b) => b.year - a.year).map((r) => <div className="row" key={r.year + r.what}><div className="row-date" style={{ width: 76 }}><b style={{ fontSize: 30 }}>{r.year}</b></div><div className="row-main"><div className="row-title">{r.what}</div>{r.note && <div className="row-meta">{r.note}</div>}</div></div>)}
          </div>
        </Section>
      )}
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          {pageOn("seasons") && <a className="btn" href="/seasons">Every season</a>}
          {pageOn("history") && <a className="btn btn-line" href="/history">Program history</a>}
          {pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}
        </div>
        <p className="small muted" style={{ marginTop: 16 }}>{site.name} boys basketball.</p>
      </Section>
    </>
  );
}
