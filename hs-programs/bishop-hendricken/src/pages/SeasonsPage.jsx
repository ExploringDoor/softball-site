// Every season. A long history folds up by decade, each decade with its record and its titles;
// any other order, or one coach, is one table.
import { useState } from "react";
import { site } from "../data/site";
import { leagueBase } from "../data/seasons";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Stats, Empty, Pick, Source, Fold, More, whole } from "../shared/ui";
import { seasonsInOrder, knownSeasons, programRecord, allTitles, titleCounts, seasonRecord, recText, pageOn, plural, sportWords } from "../lib/derive";

const startYear = (s) => Number(String(s.season).slice(0, 4));
const decadeOf = (s) => `${Math.floor(startYear(s) / 10) * 10}s`;
const games = (s) => s.w + s.l + (s.t || 0);
const full = (s) => Number.isFinite(s.w) && Number.isFinite(s.l); // wins and losses are both known
const share = (s) => (full(s) && games(s) ? (s.w + (s.t || 0) / 2) / games(s) : -1);
const sum = (list) => recText(list.filter(full).reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l, t: a.t + (s.t || 0) }), { w: 0, l: 0, t: 0 }));
const newest = (a, b) => startYear(b) - startYear(a);
const lgSum = (rows) => { const t = rows.reduce((a, s) => { const m = /^(\d+)-(\d+)/.exec(s.league || ""); return m ? { w: a.w + Number(m[1]), l: a.l + Number(m[2]) } : a; }, { w: 0, l: 0 }); return `${t.w}-${t.l}`; };
const ORDERS = { new: newest, old: (a, b) => -newest(a, b), w: (a, b) => ((lg(b) || {}).w ?? -1) - ((lg(a) || {}).w ?? -1) || newest(a, b), pct: (a, b) => lgShare(b) - lgShare(a) || newest(a, b) };
const pageOf = (s) => (s.live ? (pageOn("schedule") ? "/schedule" : "") : pageOn(`season-${s.season}`) ? `/season-${s.season}` : "");

// League records are known for every season, overall records from 2005-06 on, so the league
// record leads and an unknown overall record says so.
const lg = (s) => { const m = /^(\d+)-(\d+)/.exec(s.league || ""); return m ? { w: Number(m[1]), l: Number(m[2]) } : null; };
const lgShare = (s) => { const r = lg(s); return r && r.w + r.l ? r.w / (r.w + r.l) : -1; };
const Table = ({ list }) => (
  <div className="tbl-wrap">
    <table className="tbl seasons">
      <thead><tr><th>Season</th><th className="num">League</th><th className="num">Overall</th><th>Coach</th><th>Division</th><th>How it ended</th></tr></thead>
      <tbody>
        {list.map((s) => (
          <tr key={s.season} className={s.live ? "us" : ""}>
            <td className="strong keep season">{pageOf(s) ? <a href={pageOf(s)}>{s.season}</a> : s.season}</td>
            <td className="num record">{s.league}</td>
            <td className="num overall">{Number.isFinite(s.w) ? recText(s) : <span className="none">not found</span>}</td>
            <td className="coach">{s.coach}</td>
            <td className="division">{[s.place, s.division].filter(Boolean).join(", ")}</td>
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
  const won = (d) => { const here = allTitles.filter((t) => decadeOf(t) === d); return titleCounts().map((c) => [here.filter((t) => t.level === c.key).length, c.short]).filter(([n]) => n).map(([n, word]) => `${n} ${word}`).join(", "); };
  return (
    <>
      <PageHead id="seasons" kicker="History" title="Every Season" sub={`${site.name} ${sportWords}, year by year.`} />
      {all.length === 0 ? <Section narrow><Empty title="Seasons post here">Season by season records are added as each one is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[
              { n: all.length, label: "Seasons listed" },
              { n: new Set(all.map((s) => s.coach).filter(Boolean)).size, label: "Head coaches" },
              { n: leagueBase.winning, label: "Winning league seasons" },
              { n: allTitles.filter((t) => t.level === "state").length, label: "State championships" },
            ]} />
            <Source>{`League records come from the final standings of all ${seasonsInOrder.length} finished seasons. Added up here they come to ${leagueBase.w}-${leagueBase.l} through ${leagueBase.through}, a total no source prints. Overall records are known from ${knownSeasons[0] ? knownSeasons[0].season : ""} on and are marked not found before that.`}</Source>
          </Section>
          <Section>
            <div className="tools">
              <Pick label="Show" value={sort} onChange={setSort} options={[...(long ? [["decade", "By decade"]] : []), ["new", "Newest first"], ["old", "Oldest first"], ["w", "Most league wins"], ["pct", "Best league record"]]} />
              {coaches.length > 1 && <Pick label="Coach" value={coach} onChange={setCoach} options={[["all", "All coaches"], ...coaches.map((c) => [c, c])]} />}
              <span className="label tools-count">{plural(list.length, "season")}, {lgSum(list)} in the league</span>
            </div>
            {folded ? (
              <div className="rows">
                {decades.map((d, i) => {
                  const rows = list.filter((s) => decadeOf(s) === d), have = rows.filter(full);
                  return (
                    <Fold key={d} title={d} open={i === 0} end={lgSum(rows)} meta={[`${plural(rows.length, "season")}, league record`, won(d)].filter(Boolean).join(". ")}>
                      <Table list={rows} />
                    </Fold>
                  );
                })}
              </div>
            ) : <Table list={list} />}
            <p className="src">Every season opens its own page: the whole game list from 2014-15 on, the postseason games and honors before that.</p>
          </Section>
        </>
      )}
      <More items={[["Championships", "/championships"], ["Every playoff game", "/playoffs"], ["Record book", "/records"], ["Program history", "/history"]]} />
    </>
  );
}
