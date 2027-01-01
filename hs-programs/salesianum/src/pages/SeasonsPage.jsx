// Every season. A long history folds up by decade, each decade with its titles; any other order,
// or one coach, is one table. This program has a final record for about a third of its seasons
// and no source prints an all time total, so the page adds nothing up: no program record, no
// decade records. A season without a record has an empty record cell, and one line says why.
import { useState } from "react";
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Stats, Empty, Pick, Source, Fold, More, whole } from "../shared/ui";
import { seasonsInOrder, knownSeasons, allTitles, titleCounts, seasonRecord, recText, pageOn, plural, sportWords, firstYear } from "../lib/derive";

const startYear = (s) => Number(String(s.season).slice(0, 4));
const decadeOf = (s) => `${Math.floor(startYear(s) / 10) * 10}s`;
const games = (s) => s.w + s.l + (s.t || 0);
const full = (s) => Number.isFinite(s.w) && Number.isFinite(s.l); // wins and losses are both known
const share = (s) => (full(s) && games(s) ? (s.w + (s.t || 0) / 2) / games(s) : -1);
const newest = (a, b) => startYear(b) - startYear(a);
const ORDERS = { new: newest, old: (a, b) => -newest(a, b), w: (a, b) => (b.w ?? -1) - (a.w ?? -1) || newest(a, b), pct: (a, b) => share(b) - share(a) || newest(a, b) };
const pageOf = (s) => (s.live ? (pageOn("schedule") ? "/schedule" : "") : pageOn(`season-${s.season}`) ? `/season-${s.season}` : "");

const Table = ({ list }) => (
  <div className="tbl-wrap">
    <table className="tbl seasons">
      <thead><tr><th>Season</th><th className="num">Record</th><th className="num">Pct.</th><th>Coach</th><th className="num">League</th><th>How it ended</th></tr></thead>
      <tbody>
        {list.map((s) => (
          <tr key={s.season} className={s.live ? "us" : ""}>
            <td className="strong keep season">{pageOf(s) ? <a href={pageOf(s)}>{s.season}</a> : s.season}</td>
            <td className="num record">{Number.isFinite(s.w) ? recText(s) : ""}</td>
            <td className="num pct">{share(s) >= 0 ? share(s).toFixed(3).replace(/^0/, "") : ""}</td>
            <td className="coach">{s.coach}</td>
            <td className="num league">{s.league}</td>
            <td className="end">{s.finish && <b>{s.finish}</b>}{s.finish && (s.postseason || s.note) ? ". " : ""}<span className="muted">{whole([s.postseason, s.note].filter(Boolean).join(". "))}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function SeasonsPage() {
  const cur = seasonRecord();
  // This season comes from the schedule, never from seasons.js.
  const live = cur.played
    ? [{ season: site.season, w: cur.w, l: cur.l, t: cur.t, coach: headCoach ? headCoach.name : "", league: cur.conf.w + cur.conf.l + cur.conf.t ? recText(cur.conf) : "", finish: "In progress", live: true }] : [];
  const all = [...seasonsInOrder, ...live], long = all.length > 15;
  const [coach, setCoach] = useState("all");
  const [sort, setSort] = useState(long ? "decade" : "new");
  const coaches = [...new Set(all.map((s) => s.coach).filter(Boolean))].reverse();
  const mine = all.filter((s) => coach === "all" || s.coach === coach);
  const folded = sort === "decade" && coach === "all";
  // "Most wins" and "Best record" can only rank the seasons that have a record.
  const ranked = sort === "w" || sort === "pct";
  const list = [...(ranked ? mine.filter(full) : mine)].sort(ORDERS[sort] || newest);
  const since = firstYear() ? startYear({ season: site.season }) - firstYear() + 1 : 0, unlisted = since - all.length;
  const decades = [...new Set(all.map(decadeOf))].reverse();
  const won = (d) => { const here = allTitles.filter((t) => decadeOf(t) === d); return titleCounts().map((c) => [here.filter((t) => t.level === c.key).length, c.short]).filter(([n]) => n).map(([n, word]) => `${n} ${word}`).join(", "); };
  return (
    <>
      <PageHead id="seasons" kicker="History" title="Every Season" sub={`${site.name} ${sportWords}, year by year.`} />
      {all.length === 0 ? <Section narrow><Empty title="Seasons post here">Season by season records are added as each one is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[
              { n: all.length, label: "Seasons listed" },
              { n: knownSeasons.length, label: "Final records found" },
              { n: knownSeasons.filter((s) => s.w > s.l).length, label: "Winning seasons among them" },
              { n: knownSeasons.filter((s) => s.w >= 20).length, label: "20 win seasons among them" },
            ]} />
            <Source>{`A final record has been found for ${knownSeasons.length} of the ${seasonsInOrder.length} finished seasons listed. The others show their league record, their coach and how they ended where a source gives it, and an empty record. ${unlisted > 0 ? `${plural(unlisted, "more season")} since ${site.firstSeason} left no trace in the sources and ${unlisted === 1 ? "is" : "are"} not listed. ` : ""}No source prints an all time record, so this page does not add one up.`}</Source>
          </Section>
          <Section>
            <div className="tools">
              <Pick label="Show" value={sort} onChange={setSort} options={[...(long ? [["decade", "By decade"]] : []), ["new", "Newest first"], ["old", "Oldest first"], ["w", "Most wins"], ["pct", "Best record"]]} />
              {coaches.length > 1 && <Pick label="Coach" value={coach} onChange={setCoach} options={[["all", "All coaches"], ...coaches.map((c) => [c, c])]} />}
              <span className="label tools-count">{plural(list.length, "season")}{ranked ? " with a record" : ""}</span>
            </div>
            {folded ? (
              <div className="rows">
                {decades.map((d, i) => {
                  const rows = list.filter((s) => decadeOf(s) === d), have = rows.filter(full);
                  return (
                    <Fold key={d} title={d} open={i === 0} meta={[plural(rows.length, "season"), have.length === rows.length ? "" : have.length ? `${have.length} with a final record` : "no final record found", won(d)].filter(Boolean).join(", ")}>
                      <Table list={rows} />
                    </Fold>
                  );
                })}
              </div>
            ) : <Table list={list} />}
            {all.some(pageOf) && <p className="src">A season with a link opens its game by game page.</p>}
          </Section>
        </>
      )}
      <More items={[["Championships", "/championships"], ["Every playoff game", "/playoffs"], ["Record book", "/records"], ["Program history", "/history"]]} />
    </>
  );
}
