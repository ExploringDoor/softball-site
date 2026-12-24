// Championships: the banner wall, then every title in a table.
import { useState } from "react";
import { site } from "../data/site";
import { titles, levels, deepRuns, titlePhotos, rafterPhoto } from "../data/titles";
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
          {titlePhotos.length > 0 && (
            <Section kicker="The proof" title="Pictures from the title years">
              <div className="champ-shots">
                {[...new Set(titlePhotos.map((p) => `${p.year}|${p.level}`))].map((k) => {
                  const [year, level] = k.split("|");
                  const t = titles.find((x) => String(x.year) === year && x.level === level) || {};
                  const shots = titlePhotos.filter((p) => String(p.year) === year && p.level === level);
                  return (
                    <div className="champ-shot" key={k}>
                      <div className="champ-shot-text">
                        <div className="kicker">{levelOf(level).label}</div>
                        <div className="champ-year">{year}</div>
                        {t.score && <p>Judge {t.score.split("-")[0]}, {t.opponent} {t.score.split("-")[1]}</p>}
                        {t.site && <p className="muted">{t.site}</p>}
                        {t.coach && <p className="muted">Coach {t.coach}</p>}
                      </div>
                      <div className="champ-shot-pics">
                        {shots.map((p) => <figure key={p.src} className={p.whole ? "whole" : ""}><img src={p.src} alt={p.alt} loading="lazy" width={p.w} height={p.h} /><figcaption>{p.caption}</figcaption></figure>)}
                      </div>
                    </div>
                  );
                })}
              </div>
              {rafterPhoto && <figure className="rafter-shot"><img src={rafterPhoto.src} alt={rafterPhoto.alt} loading="lazy" width={rafterPhoto.w} height={rafterPhoto.h} /><figcaption>{rafterPhoto.caption}</figcaption></figure>}
              <p className="small muted" style={{ marginTop: 12 }}>Pictures from the program's Instagram, @fjhoops, and the school's athletics site. A picture is only placed beside a title when the score, plaque, trophy, banner or medal in it, or the program's own caption, proves which one it is. No photographs of the 1975, 1977 or 1998 champions have been found that this site is allowed to use; their banners stand in until one is.</p>
            </Section>
          )}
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
                <thead><tr><th>Year</th><th>Title</th><th className="num">Record</th><th>Coach</th><th>Final or league mark</th></tr></thead>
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
        <Section title="Finals and deep runs" narrow>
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
