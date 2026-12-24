// Every season in one table: sort any column, filter by decade and coach.
// Roman Catholic's league record is on file for every season since 1920; the
// overall record is on file from 1985-86 on and for the earlier title teams.
import { useMemo, useState } from "react";
import { site } from "../data/site";
import { seasons } from "../data/seasons";
import { PageHead, Section, Stats, Empty } from "../shared/ui";
import { knownSeasons, hasGames, seasonRecord, pageOn, titlesOf } from "../lib/derive";
import { lastSeason } from "../data/lastSeason";

const startYear = (s) => Number(String(s.season).slice(0, 4));
const decadeOf = (s) => `${Math.floor((startYear(s) + 1) / 10) * 10}s`;
const pct = (s) => (Number.isFinite(s.w) && s.w + s.l ? s.w / (s.w + s.l) : -1);
const lg = (s) => { const m = /^(\d+)-(\d+)$/.exec(s.league || ""); return m ? { w: Number(m[1]), l: Number(m[2]) } : null; };
const lgPct = (s) => { const r = lg(s); return r && r.w + r.l ? r.w / (r.w + r.l) : -1; };

export default function SeasonsPage() {
  const [decade, setDecade] = useState("all");
  const [coach, setCoach] = useState("all");
  const [only, setOnly] = useState("all");
  const [sort, setSort] = useState({ key: "season", dir: -1 });
  const cur = seasonRecord();
  const live = cur.played && !seasons.some((s) => s.season === site.season) ? [{ season: site.season, w: cur.w, l: cur.l, coach: seasons.length ? seasons[seasons.length - 1].coach : "", league: cur.cw + cur.cl ? `${cur.cw}-${cur.cl}` : "", finish: "", postseason: "In progress", live: true }] : [];
  const all = [...seasons, ...live];
  const decades = useMemo(() => [...new Set(all.map(decadeOf))].sort().reverse(), []);
  const coaches = useMemo(() => [...new Set(seasons.map((s) => s.coach).filter(Boolean))], []);
  const list = all
    .filter((s) => (decade === "all" || decadeOf(s) === decade) && (coach === "all" || s.coach === coach) && (only === "all" || (only === "titles" && s.finish) || (only === "games" && hasGames(s.season))))
    .sort((a, b) => {
      const v = sort.key === "season" ? startYear(a) - startYear(b) : sort.key === "w" ? (a.w ?? -1) - (b.w ?? -1) : sort.key === "pct" ? pct(a) - pct(b) : sort.key === "league" ? lgPct(a) - lgPct(b) : String(a[sort.key] || "").localeCompare(String(b[sort.key] || ""));
      return v * sort.dir || startYear(b) - startYear(a);
    });
  const known = list.filter((s) => Number.isFinite(s.w) && !s.live);
  const tot = known.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l }), { w: 0, l: 0 });
  const ltot = list.filter((s) => !s.live).reduce((a, s) => { const r = lg(s); return r ? { w: a.w + r.w, l: a.l + r.l } : a; }, { w: 0, l: 0 });
  const allLeague = seasons.reduce((a, s) => { const r = lg(s); return r ? { w: a.w + r.w, l: a.l + r.l } : a; }, { w: 0, l: 0 });
  const head = (key, label, num) => (
    <th className={num ? "num" : ""} aria-sort={sort.key === key ? (sort.dir > 0 ? "ascending" : "descending") : "none"}>
      <button type="button" className={sort.key === key ? (sort.dir > 0 ? "asc" : "desc") : ""} aria-pressed={sort.key === key} onClick={() => setSort({ key, dir: sort.key === key ? -sort.dir : key === "coach" ? 1 : -1 })}>{label}</button>
    </th>
  );
  const linkFor = (s) => (s.live ? (pageOn("schedule") ? "/schedule" : "") : !hasGames(s.season) ? "" : s.season === lastSeason.season && pageOn("lastseason") ? "/lastseason" : `/season-${s.season}`);
  return (
    <>
      <PageHead id="seasons" kicker="History" title="Every Season" sub={`${site.name} boys basketball, year by year, from the first Catholic League season in 1920.`} />
      {seasons.length === 0 ? <Section narrow><Empty title="Seasons post here">Season by season records are added as each one is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[
              { n: String(all.length), label: "Seasons listed" },
              { n: `${allLeague.w}-${allLeague.l}`, label: "Catholic League record, 1920 to 2026" },
              { n: String(titlesOf("league").length), label: "League titles" },
              { n: String(knownSeasons.filter((s) => s.w >= 20).length), label: "20 win seasons on file" },
            ]} />
            <p className="small muted" style={{ marginTop: 10 }}>League records are regular season games from the league standings. Overall records are on file from 1985-86 on and for the earlier title teams, {knownSeasons.length} seasons in all.</p>
          </Section>
          <Section>
            <div className="tools">
              <label className="pick"><span>Decade</span>
                <select value={decade} onChange={(e) => setDecade(e.target.value)}><option value="all">All decades</option>{decades.map((d) => <option key={d} value={d}>{d}</option>)}</select>
              </label>
              <label className="pick"><span>Coach</span>
                <select value={coach} onChange={(e) => setCoach(e.target.value)}><option value="all">All coaches</option>{coaches.map((c) => <option key={c} value={c}>{c}</option>)}</select>
              </label>
              <label className="pick"><span>Show</span>
                <select value={only} onChange={(e) => setOnly(e.target.value)}><option value="all">Every season</option><option value="titles">Title seasons</option><option value="games">Seasons with game pages</option></select>
              </label>
              <span className="label tools-count">{list.length} {list.length === 1 ? "season" : "seasons"}{ltot.w + ltot.l ? `, league ${ltot.w}-${ltot.l}` : ""}{known.length ? `, overall ${tot.w}-${tot.l} in ${known.length}` : ""}</span>
            </div>
            <div className="tbl-wrap">
              <table className="tbl seasons">
                <thead><tr>{head("season", "Season")}{head("league", "League", true)}{head("w", "Overall", true)}{head("pct", "Pct.", true)}{head("coach", "Coach")}<th>Titles and how it ended</th></tr></thead>
                <tbody>
                  {list.map((s) => {
                    const href = linkFor(s);
                    return (
                      <tr key={s.season} className={s.live ? "us" : ""}>
                        <td className="strong">{href ? <a href={href}>{s.season}</a> : s.season}</td>
                        <td className="num">{s.league}</td>
                        <td className="num">{Number.isFinite(s.w) ? `${s.w}-${s.l}` : ""}</td>
                        <td className="num">{Number.isFinite(s.w) && s.w + s.l ? (s.w / (s.w + s.l)).toFixed(3).replace(/^0/, "") : ""}</td>
                        <td>{s.coach}</td>
                        <td>{s.finish && <span className="tag hot">{s.finish}</span>} <span className="muted">{s.postseason}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {list.length === 0 && <p className="note">No seasons match those filters.</p>}
            <p className="small muted" style={{ marginTop: 12 }}>A linked season opens its game by game page. Tap a column name to sort. A blank overall record means none has been found yet.</p>
          </Section>
        </>
      )}
    </>
  );
}
