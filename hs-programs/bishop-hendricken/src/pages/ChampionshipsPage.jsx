// Championships: the pictures of the title nights, the biggest titles first, then the banners,
// every title in a table, and the deep runs that ended one game short.
import { useState } from "react";
import { deepRuns, firstPlace } from "../data/titles";
import { figures } from "../data/photos";
import { PageHead, Section, Stats, Empty, Filter, Banners, BannerHint, More, whole } from "../shared/ui";
import { Gallery } from "../shared/photos";
import { allTitles, titlesOf, titleCounts, titlesNewest, levelOf, levelRank, pageOn, plural, fmtDay } from "../lib/derive";
import { titlesWithPhotos } from "../lib/photos";

const gameLine = (t) => (t.score ? `${t.score}${t.opponent ? ` over ${t.opponent}` : ""}${t.site ? `, ${t.site}` : ""}` : t.note || "");
const Capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ChampionshipsPage() {
  const counts = titleCounts();
  const [level, setLevel] = useState("all");
  const [all, setAll] = useState(() => window.location.hash.length > 1); // a link to one title needs its row
  const rows = titlesNewest().filter((t) => level === "all" || t.level === level);
  const shown = all || rows.length < 40 ? rows : rows.slice(0, 12);
  const nights = titlesWithPhotos().sort((a, b) => levelRank(a) - levelRank(b)), withNight = new Set(nights.map((t) => t.key));
  const anyRecord = allTitles.some((t) => t.record), anyCoach = allTitles.some((t) => t.coach), anyGame = allTitles.some(gameLine);
  // The photo beside the heading steps aside when the same file is in a title night below.
  const twice = !!figures.championships && nights.some((t) => t.photos.some((p) => p.src === figures.championships.src));
  return (
    <>
      <PageHead id="championships" title="Championships" bare={twice} />
      {allTitles.length === 0 ? <Section narrow><Empty title="Banners post here">Championships are listed once each one is confirmed against a source.</Empty></Section> : (
        <>
          <Section><Stats items={counts.slice(0, 4).map((c) => ({ n: c.n, label: Capital(c.n === 1 ? c.one : c.plural) }))} /></Section>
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
          {counts.map((c, k) => (
            <Section key={c.key} title={Capital(c.n === 1 ? c.one : c.plural)}>
              <Banners list={titlesOf(c.key)} large={k === 0 && counts.length > 1 && c.n < 9} />
              {k === counts.length - 1 && <BannerHint list={allTitles} />}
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
                      <td className="strong lead">{pageOn(`season-${t.season}`) ? <a href={`/season-${t.season}`}>{t.year}</a> : t.year} {levelOf(t.level).label}</td>
                      {anyRecord && <td className="num strong last">{t.record}</td>}
                      {anyCoach && <td className="full nowrap">{t.coach}</td>}
                      {anyGame && <td className="full muted">{whole(gameLine(t))}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {shown.length < rows.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(rows.length, "title")}</button></div>}
          </Section>
        </>
      )}
      {firstPlace.length > 0 && (
        <Section title="First in the division" kicker={`${firstPlace.length} regular seasons, ties included`}>
          <p className="src" style={{ marginTop: 0, marginBottom: 14 }}>Not counted among the championships above. Worked out from the final league standings of each season.</p>
          <div className="tbl-wrap">
            <table className="tbl stack">
              <thead><tr><th>Season</th><th className="num">League</th><th>Finish</th><th>Coach</th></tr></thead>
              <tbody>{[...firstPlace].reverse().map((f) => <tr key={f.season}><td className="strong lead"><a href={`/season-${f.season}`}>{f.season}</a></td><td className="num strong last">{f.league}</td><td className="full">{f.what}</td><td className="full muted">{f.coach}</td></tr>)}</tbody>
            </table>
          </div>
        </Section>
      )}
      {deepRuns.length > 0 && (
        <Section title="Finals lost">
          <div className="rows two">
            {[...deepRuns].sort((a, b) => b.year - a.year).map((r) => <div className="row" key={r.year + r.what}><span className="rec-val small">{r.year}</span><div className="row-main"><div className="row-title">{r.what}</div>{r.note && <div className="row-meta">{whole(r.note)}</div>}</div></div>)}
          </div>
        </Section>
      )}
      <More items={[["Every playoff game", "/playoffs"], ["Every season", "/seasons"], ["Program history", "/history"], ["Record book", "/records"]]} />
    </>
  );
}
