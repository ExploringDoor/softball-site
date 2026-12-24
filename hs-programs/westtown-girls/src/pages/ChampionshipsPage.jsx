// Championships: the banner wall, then every title in a table.
import { useState } from "react";
import { site } from "../data/site";
import { setForTitle, setCredit } from "../data/albums";
import { titles, levels, deepRuns } from "../data/titles";
import { PageHead, Section, Stats, Empty, Filter, Banner, PageFigure, Gallery } from "../shared/ui";
import { titlesOf, titleCounts, levelOf, pageOn, hasGames, fmtDay } from "../lib/derive";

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
            <div style={{ marginTop: 28 }}><PageFigure id="banners" wide /></div>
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
          {titles.some((t) => (t.photos || []).length) && (
            <Section title="Title nights" kicker="Photos from the school">
              <div className="shots">
                {[...titles].filter((t) => (t.photos || []).length).sort((a, b) => String(b.date).localeCompare(String(a.date))).map((t) => (
                  <div className="shot" key={t.year + t.level}>
                    <div className="shot-head">
                      <div>
                        <div className="kicker">{t.year} {levelOf(t.level).label}</div>
                        <div className="shot-score">{t.score}</div>
                      </div>
                      <div>
                        <p>over {t.opponent}{t.site ? `, ${t.site}` : ""}{t.date ? `, ${fmtDay(t.date, { month: "long", day: "numeric", year: "numeric" })}` : ""}.{t.record ? ` Season record ${t.record}.` : ""}</p>
                        {t.season && hasGames(t.season) && pageOn("seasons") && <a className="btn btn-line btn-sm" style={{ marginTop: 12 }} href={`/season-${t.season}`}>The {t.season} season</a>}
                      </div>
                    </div>
                    <div className={`shot-set n${t.photos.length}`}>
                      {t.photos.map((ph) => (
                        <figure key={ph.src} style={{ maxWidth: ph.w }}>
                          <img src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} loading="lazy" decoding="async" />
                          {ph.caption && <figcaption>{ph.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                    {setForTitle(t) && <div style={{ marginTop: 14 }}><Gallery items={setForTitle(t).photos} credit={setCredit} /></div>}
                  </div>
                ))}
              </div>
              <p className="small muted" style={{ marginTop: 12 }}>No photo from the school or the team has been found yet for the 2023 and 2024 titles, the 2020 league title or the 1996 and 1997 teams.</p>
            </Section>
          )}
          <Section title="Every title">
            {counts.length > 1 && <div className="tools"><Filter options={[["all", "All"], ...counts.map((c) => [c.key, c.short])]} value={level} onChange={setLevel} label="Level" /></div>}
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Year</th><th>Title</th><th className="num">Record</th><th>Coach</th><th>Title game</th></tr></thead>
                <tbody>
                  {rows.map((t) => (
                    <tr key={`${t.year}-${t.level}`}>
                      <td className="strong">{t.season && hasGames(t.season) && pageOn("seasons") ? <a href={`/season-${t.season}`}>{t.year}</a> : t.year}</td>
                      <td>{levelOf(t.level).label}</td>
                      <td className="num">{t.record || ""}</td>
                      <td>{t.coach || ""}</td>
                      <td className="muted">{t.score ? `${t.score}${t.opponent ? ` over ${t.opponent}` : ""}${t.site ? `, ${t.site}` : ""}` : t.note || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </>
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
        <p className="small muted" style={{ marginTop: 16 }}>{site.name} {site.sport.toLowerCase()}.</p>
      </Section>
    </>
  );
}
