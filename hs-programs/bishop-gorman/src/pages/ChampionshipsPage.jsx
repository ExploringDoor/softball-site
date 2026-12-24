// Championships: the banner wall, then every title in a table.
import { useState } from "react";
import { site } from "../data/site";
import { titles, levels, deepRuns } from "../data/titles";
import { titlePhotos, bannerPhoto } from "../data/photos";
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
                  {titlesOf(c.key).map((t, i) => <Banner key={t.year} t={t} i={i} level={c} top={c.key === topKey} href={t.season && hasGames(t.season) && pageOn("seasons") ? `/season-${t.season}` : undefined} />)}
                </div>
              </div>
            </Section>
          ))}
          {(titlePhotos.length > 0 || bannerPhoto) && (
            <Section kicker="From the title nights" title="The championships in pictures">
              {[...new Set(titlePhotos.map((p) => p.year))].sort((a, b) => b - a).map((year) => {
                const set = titlePhotos.filter((p) => p.year === year);
                const t = titles.find((x) => x.level === "state" && x.year === year);
                return (
                  <div className="title-set" key={year}>
                    <div className="sec-head">
                      <div>
                        <h3 className="h2">{year} state champions</h3>
                        {t && t.score && <p className="muted" style={{ marginTop: 4 }}>{t.score} over {t.opponent}{t.site ? `, ${t.site}` : ""}.{t.record ? ` ${t.record}.` : ""}</p>}
                      </div>
                      <span className="label">{set.length} {set.length === 1 ? "photo" : "photos"}</span>
                    </div>
                    <div className="title-photos">
                      {set.map((p) => (
                        <figure className={`tp${p.whole ? " whole" : ""}`} key={p.src}>
                          <img src={p.src} alt={p.alt} loading="lazy" width={p.w} height={p.h} style={p.whole ? undefined : { objectPosition: p.pos || "50% 20%" }} />
                          <figcaption><span>{p.caption}</span></figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                );
              })}
              {bannerPhoto && (
                <div className="title-set">
                  <div className="sec-head"><div><h3 className="h2">In the gym</h3></div></div>
                  <div className="title-photos">
                    <figure className="tp banner-shot">
                      <img src={bannerPhoto.src} alt={bannerPhoto.alt} loading="lazy" width={bannerPhoto.w} height={bannerPhoto.h} />
                      <figcaption><span>{bannerPhoto.caption}</span></figcaption>
                    </figure>
                  </div>
                </div>
              )}
              <p className="small muted" style={{ marginTop: 12 }}>Photos from the program's Instagram, @gormanhoops. Each is matched to its title by the banner, the trophy plate or the arena in the picture, or by the day the team posted it.</p>
              {pageOn("photos") && <div className="btn-row"><a className="btn btn-line" href="/photos">All photos</a></div>}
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
                      <td>{t.cls ? `Class ${t.cls} state champions`.replace("Class Division I", "Division I") : levelOf(t.level).label}</td>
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
        <p className="small muted" style={{ marginTop: 16 }}>State titles and finals: NIAA record book and the school's championships page. Region and league titles: the Review-Journal team page. {site.name} boys basketball.</p>
      </Section>
    </>
  );
}
