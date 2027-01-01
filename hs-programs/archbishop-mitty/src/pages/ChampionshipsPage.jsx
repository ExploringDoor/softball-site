// Championships: the pictures of the title nights, the biggest titles first, then the banners,
// every title in a table, and the deep runs that ended one game short.
import { useState } from "react";
import { leagueTitles, leagueNote, schoolListing, stateFinalsNote } from "../data/titles";
import { figures } from "../data/photos";
import { PageHead, Section, Stats, Empty, Filter, Banners, BannerHint, More, Source, Result, whole } from "../shared/ui";
import { Gallery } from "../shared/photos";
import { allTitles, titlesOf, titleCounts, titlesNewest, levelOf, levelRank, pageOn, plural, fmtDay } from "../lib/derive";
import { titlesWithPhotos } from "../lib/photos";
import { stateFinals } from "../lib/program";

const gameLine = (t) => (t.score ? `${t.score}${t.opponent ? ` over ${t.opponent}` : ""}${t.site ? `, ${t.site}` : ""}` : t.note || "");
const NIGHTS = 4; // title nights shown before the button
const Capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ChampionshipsPage() {
  const counts = titleCounts();
  const [level, setLevel] = useState("all");
  const [all, setAll] = useState(() => window.location.hash.length > 1); // a link to one title needs its row
  const rows = titlesNewest().filter((t) => level === "all" || t.level === level);
  const shown = all || rows.length < 16 ? rows : rows.slice(0, 12);
  const nights = titlesWithPhotos().sort((a, b) => levelRank(a) - levelRank(b)), withNight = new Set(nights.map((t) => t.key));
  const anyRecord = allTitles.some((t) => t.record), anyCoach = allTitles.some((t) => t.coach), anyGame = allTitles.some(gameLine);
  const [every, setEvery] = useState(() => window.location.hash.length > 1);
  const someNights = every || nights.length < NIGHTS + 2 ? nights : nights.slice(0, NIGHTS);
  const finals = stateFinals();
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
              {someNights.map((t) => (
                <div className="photo-set night" key={t.key} id={t.key}>
                  <div className="big">{t.year}</div>
                  <h3 className="h2">{levelOf(t.level).label}</h3>
                  <p className="row-meta">{whole([gameLine(t) || t.sub, (gameLine(t) || !t.sub) && t.date && fmtDay(t.date), t.photos.length > 1 && plural(t.photos.length, "photo")].filter(Boolean).join(". "))}</p>
                  <Gallery photos={t.photos} first={5} />
                </div>
              ))}
              {someNights.length < nights.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setEvery(true)}>Show all {plural(nights.length, "title night")}</button></div>}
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
                      {anyCoach && <td className="full">{t.coach}</td>}
                      {anyGame && <td className="full muted">{whole(gameLine(t))}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {shown.length < rows.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>{level === "all" && counts.length > 1 ? "Show every title" : `Show all ${plural(rows.length, levelOf(level).one || "title", levelOf(level).plural)}`}</button></div>}
          </Section>
        </>
      )}
      {finals.length > 0 && (
        <Section title="State finals">
          <div className="rows two">
            {finals.map((g) => (
              <div className="row" key={g.year}>
                <span className="rec-val small">{g.year}</span>
                <div className="row-main"><div className="row-title">{g.opp}</div><div className="row-meta">{[g.cls, g.place].filter(Boolean).join(", ")}</div></div>
                <div className="row-end"><Result g={g} /></div>
              </div>
            ))}
          </div>
          <Source>{stateFinalsNote}</Source>
        </Section>
      )}
      {leagueTitles.length > 0 && (
        <Section title="League titles">
          <div className="rows league-years">
            {leagueTitles.map((l) => (
              <div className="row" key={l.league}>
                <div className="row-main">
                  <div className="row-title">{l.name || l.league}</div>
                  <p className="level-years">{l.years.map((y) => <span key={y}>{y}{l.shared.includes(y) && <small> shared</small>}</span>)}</p>
                </div>
              </div>
            ))}
          </div>
          <Source>{leagueNote}</Source>
          <Source>{schoolListing}</Source>
        </Section>
      )}
      <More items={[["Every playoff game", "/playoffs"], ["Every season", "/seasons"], ["Program history", "/history"], ["Record book", "/records"]]} />
    </>
  );
}
