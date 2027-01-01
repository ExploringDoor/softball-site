// Every season. A long history folds up by decade, each decade with its record and its titles;
// any other order, or one coach, is one table.
import { useState } from "react";
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { eraRecord } from "../data/history";
import { PageHead, Section, Stats, Empty, Pick, Source, Fold, More, whole } from "../shared/ui";
import { seasonsInOrder, knownSeasons, programRecord, allTitles, titleCounts, seasonRecord, recText, pageOn, plural, sportWords, lastResult, fmt } from "../lib/derive";

const startYear = (s) => Number(String(s.season).slice(0, 4));
const decadeOf = (s) => `${Math.floor(startYear(s) / 10) * 10}s`;
const games = (s) => s.w + s.l + (s.t || 0);
const full = (s) => Number.isFinite(s.w) && Number.isFinite(s.l); // wins and losses are both known
const share = (s) => (full(s) && games(s) ? (s.w + (s.t || 0) / 2) / games(s) : -1);
const sum = (list) => recText(list.filter(full).reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l, t: a.t + (s.t || 0) }), { w: 0, l: 0, t: 0 }));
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
            <td className="num record">{Number.isFinite(s.w) ? recText(s) : <span className="none">Record not found</span>}</td>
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
  const list = [...mine].sort(ORDERS[sort] || newest), known = list.filter(full);
  const decades = [...new Set(all.map(decadeOf))].reverse();
  const p = programRecord();
  // Big type only for a total a source prints. Our own sum, with seasons missing, is the small line.
  const era = !p.whole && eraRecord ? eraRecord : null, last = lastResult();
  const asOf = last ? fmt(last.iso, { month: "long", day: "numeric", year: "numeric" }) : "";
  const winning = knownSeasons.filter((s) => s.w > s.l).length, twenty = knownSeasons.filter((s) => s.w >= 20).length;
  const won = (d) => { const here = allTitles.filter((t) => decadeOf(t) === d); return titleCounts().map((c) => [here.filter((t) => t.level === c.key).length, c.short]).filter(([n]) => n).map(([n, word]) => `${n} ${word}`).join(", "); };
  return (
    <>
      <PageHead id="seasons" kicker="History" title="Every Season" sub={`${site.name} ${sportWords}, year by year.`} />
      {all.length === 0 ? <Section narrow><Empty title="Seasons post here">Season by season records are added as each one is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[
              { n: all.length, label: "Seasons listed" },
              era ? { n: recText(era), label: `${era.from} through ${era.through}` } : p.w + p.l > 0 && { n: recText(p), label: p.recordLabel },
              !era && { n: winning, label: "Winning seasons" },
              !era && { n: twenty, label: "20 win seasons" },
            ]} />
            {era
              ? <Source>{`${recText(era)} from ${era.from} through ${era.through} is the total ${era.by} prints. The ${knownSeasons.length} past seasons with a known record and this season${asOf ? ` through ${asOf}` : ""} add up to ${recText(p)}. Of those ${knownSeasons.length}, ${winning} were winning seasons and ${twenty} had 20 wins or more.`}</Source>
              : <Source>{p.note}</Source>}
          </Section>
          <Section>
            <div className="tools">
              <Pick label="Show" value={sort} onChange={setSort} options={[...(long ? [["decade", "By decade"]] : []), ["new", "Newest first"], ["old", "Oldest first"], ["w", "Most wins"], ["pct", "Best record"]]} />
              {coaches.length > 1 && <Pick label="Coach" value={coach} onChange={setCoach} options={[["all", "All coaches"], ...coaches.map((c) => [c, c])]} />}
              <span className="label tools-count">{plural(list.length, "season")}{known.length ? `, ${sum(known)}${known.length < list.length ? ` in the ${known.length} with a record` : ""}` : ""}</span>
            </div>
            {folded ? (
              <div className="rows">
                {decades.map((d, i) => {
                  const rows = list.filter((s) => decadeOf(s) === d), have = rows.filter(full);
                  return (
                    <Fold key={d} title={d} open={i === 0} end={have.length ? sum(have) : ""} meta={[have.length === rows.length ? plural(rows.length, "season") : `${have.length} of ${rows.length} records known`, won(d)].filter(Boolean).join(". ")}>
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
