// Championships: the pictures of the title nights, the biggest titles first, then the banners,
// every title in a table, and the deep runs that ended one game short.
import { useState } from "react";
import { deepRuns } from "../data/titles";
import { figures } from "../data/photos";
import { PageHead, Section, Stats, Empty, Filter, Banners, BannerHint, More, whole } from "../shared/ui";
import { Gallery } from "../shared/photos";
import { allTitles, titlesOf, titleCounts, titlesNewest, levelOf, levelRank, pageOn, plural, fmtDay } from "../lib/derive";
import { titlesWithPhotos } from "../lib/photos";

// The division or the tournament first, then the final, then a note: "Division V. 47-33 over Pinewood, Sleep Train Arena".
const gameLine = (t) => [t.name || t.cls, t.score ? `${t.score}${t.opponent ? ` over ${t.opponent}` : ""}${t.site ? `, ${t.site}` : ""}` : "", t.note].filter(Boolean).join(". ");
const Capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ChampionshipsPage() {
  const counts = titleCounts();
  const [level, setLevel] = useState("all");
  const [all, setAll] = useState(() => window.location.hash.length > 1); // a link to one title needs its row
  const rows = titlesNewest().filter((t) => level === "all" || t.level === level);
  const shown = all || rows.length < 16 ? rows : rows.slice(0, 12);
  const nights = titlesWithPhotos().sort((a, b) => levelRank(a) - levelRank(b)), withNight = new Set(nights.map((t) => t.key));
  const anyRecord = allTitles.some((t) => t.record), anyCoach = allTitles.some((t) => t.coach), anyGame = allTitles.some(gameLine);
  // The photo beside the heading steps aside when the same file is in a title night below.
  const twice = !!figures.championships && nights.some((t) => t.photos.some((p) => p.src === figures.championships.src));
  return (
    <>
      <PageHead id="championships" title="Championships" bare={twice} />
      {allTitles.length === 0 ? <Section narrow><Empty title="Banners post here">Championships are listed once each one is confirmed against a source.</Empty></Section> : (
        <>
          {/* One number per kind of title, never a sum across kinds. A level marked minor (titles.js) has no big number: its years are listed below. */}
          <Section><Stats items={counts.filter((c) => !c.minor).slice(0, 6).map((c) => ({ n: c.n, label: Capital(c.n === 1 ? c.one : c.plural) }))} /></Section>
          {nights.length > 0 && (
            <Section title="Title nights">
              {nights.map((t) => (
                <div className="photo-set night" key={t.key} id={t.key}>
                  <div className="big">{t.year}</div>
                  <h3 className="h2">{levelOf(t.level).label}</h3>
                  <p className="row-meta">{whole([gameLine(t) || t.sub, (gameLine(t) || !t.sub) && t.date && fmtDay(t.date), plural(t.photos.length, "photo")].filter(Boolean).join(". "))}</p>
                  <Gallery photos={t.photos} first={5} />
                </div>
              ))}
            </Section>
          )}
          {/* A minor level gets no banner: its rows stand in the table below, each with its own name. */}
          {counts.filter((c) => !c.minor).map((c, k, kinds) => (
            <Section key={c.key} title={Capital(c.n === 1 ? c.one : c.plural)}>
              <Banners list={titlesOf(c.key)} large={k === 0 && kinds.length > 1 && c.n < 9} />
              {k === kinds.length - 1 && <BannerHint list={allTitles} />}
            </Section>
          ))}
          <Section title="Every title">
            {counts.length > 1 && <div className="tools"><Filter options={[["all", "All"], ...counts.map((c) => [c.key, c.short])]} value={level} onChange={setLevel} label="Level" /></div>}
            <div className="tbl-wrap">
              <table className="tbl stack">
                <thead><tr><th>Title</th>{anyRecord && <th className="num">Record</th>}{anyCoach && <th>Coach</th>}{anyGame && <th>Title game</th>}</tr></thead>
                <tbody>
                  {shown.map((t) => (
                    <tr key={t.key} id={withNight.has(t.key) ? undefined : t.key}>
                      <td className="strong lead">{pageOn(`season-${t.season}`) ? <a href={`/season-${t.season}`}>{t.year}</a> : t.year} {t.name ? `${t.name} champions` : levelOf(t.level).label}</td>
                      {anyRecord && <td className="num strong last">{t.record}</td>}
                      {anyCoach && <td className="full">{t.coach}</td>}
                      {anyGame && <td className="full muted">{whole(gameLine({ ...t, name: "" }))}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {shown.length < rows.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>{level === "all" && counts.length > 1 ? "Show every title" : `Show all ${plural(rows.length, levelOf(level).one || "title", levelOf(level).plural)}`}</button></div>}
          </Section>
        </>
      )}
      {deepRuns.length > 0 && (
        <Section title="Deep runs">
          <div className="rows two">
            {[...deepRuns].sort((a, b) => b.year - a.year).map((r) => <div className="row" key={r.year + r.what}><span className="rec-val small">{r.year}</span><div className="row-main"><div className="row-title">{r.what}</div>{r.note && <div className="row-meta">{whole(r.note)}</div>}</div></div>)}
          </div>
        </Section>
      )}
      <More items={[["Every playoff game", "/playoffs"], ["Every season", "/seasons"], ["Program history", "/history"], ["Record book", "/records"]]} />
    </>
  );
}
