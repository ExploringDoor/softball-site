// Every season in one table: sort any column, filter by decade and coach.
import { useMemo, useState } from "react";
import { site } from "../data/site";
import { seasons, seasonsNote } from "../data/seasons";
import { titles } from "../data/titles";
import { PageHead, Section, Stats, Empty } from "../shared/ui";
import { knownSeasons, programRecord, hasGames, seasonRecord, pageOn } from "../lib/derive";
import { lastSeason } from "../data/lastSeason";

const startYear = (s) => Number(String(s.season).slice(0, 4));
const decadeOf = (s) => `${Math.floor(startYear(s) / 10) * 10}s`;
const pct = (s) => (Number.isFinite(s.w) && s.w + s.l ? s.w / (s.w + s.l) : -1);

export default function SeasonsPage() {
  const [decade, setDecade] = useState("all");
  const [coach, setCoach] = useState("all");
  const [sort, setSort] = useState({ key: "season", dir: -1 });
  const decades = useMemo(() => [...new Set(seasons.map(decadeOf))].sort().reverse(), []);
  const coaches = useMemo(() => [...new Set(seasons.map((s) => s.coach).filter(Boolean))], []);
  const cur = seasonRecord();
  const live = cur.played && !seasons.some((s) => s.season === site.season) ? [{ season: site.season, w: cur.w, l: cur.l, coach: seasons.length ? seasons[seasons.length - 1].coach : "", league: cur.cw + cur.cl ? `${cur.cw}-${cur.cl}` : "", finish: "In progress", postseason: "", live: true }] : [];
  const list = [...seasons, ...live]
    .filter((s) => (decade === "all" || decadeOf(s) === decade) && (coach === "all" || s.coach === coach))
    .sort((a, b) => {
      const v = sort.key === "season" ? startYear(a) - startYear(b) : sort.key === "w" ? (a.w ?? -1) - (b.w ?? -1) : sort.key === "pct" ? pct(a) - pct(b) : String(a[sort.key] || "").localeCompare(String(b[sort.key] || ""));
      return v * sort.dir || startYear(b) - startYear(a);
    });
  const known = list.filter((s) => Number.isFinite(s.w));
  const tot = known.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l }), { w: 0, l: 0 });
  const p = programRecord();
  const head = (key, label, num) => (
    <th className={num ? "num" : ""} aria-sort={sort.key === key ? (sort.dir > 0 ? "ascending" : "descending") : "none"}>
      <button type="button" className={sort.key === key ? (sort.dir > 0 ? "asc" : "desc") : ""} aria-pressed={sort.key === key} onClick={() => setSort({ key, dir: sort.key === key ? -sort.dir : key === "coach" ? 1 : -1 })}>{label}</button>
    </th>
  );
  const linkFor = (s) => (s.live ? (pageOn("schedule") ? "/schedule" : "") : !hasGames(s.season) ? "" : s.season === lastSeason.season && pageOn("lastseason") ? "/lastseason" : `/season-${s.season}`);
  return (
    <>
      <PageHead id="seasons" kicker="History" title="Every Season" sub={`${site.name} boys basketball, year by year.`} />
      {seasons.length === 0 ? <Section narrow><Empty title="Seasons post here">Season by season records are added as each one is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[
              { n: String(seasons.length), label: "Seasons listed" },
              ...(site.allTimeKnown === false
                ? [{ n: String(titles.filter((t) => t.level === "state").length), label: "State championships" },
                   { n: `${p.w.toLocaleString()}-${p.l.toLocaleString()}`, label: `Record in the ${p.seasons} full seasons on record, plus this one` },
                   { n: String(knownSeasons.filter((s) => s.w >= 20).length), label: `20 win seasons in those ${p.seasons} full seasons` }]
                : [{ n: `${p.w.toLocaleString()}-${p.l.toLocaleString()}`, label: "All time record" },
                   { n: String(knownSeasons.filter((s) => s.w > s.l).length), label: "Winning seasons" },
                   { n: String(knownSeasons.filter((s) => s.w >= 20).length), label: "20 win seasons" }]),
            ]} />
            {seasonsNote && <p className="small muted" style={{ marginTop: 12, maxWidth: 780 }}>{seasonsNote}</p>}
          </Section>
          <Section>
            <div className="tools">
              <label className="pick"><span>Decade</span>
                <select value={decade} onChange={(e) => setDecade(e.target.value)}><option value="all">All decades</option>{decades.map((d) => <option key={d} value={d}>{d}</option>)}</select>
              </label>
              {coaches.length > 1 && (
                <label className="pick"><span>Coach</span>
                  <select value={coach} onChange={(e) => setCoach(e.target.value)}><option value="all">All coaches</option>{coaches.map((c) => <option key={c} value={c}>{c}</option>)}</select>
                </label>
              )}
              <span className="label tools-count">{list.length} {list.length === 1 ? "season" : "seasons"}{known.length ? `, ${tot.w}-${tot.l}` : ""}</span>
            </div>
            <div className="tbl-wrap">
              <table className="tbl seasons">
                <thead><tr>{head("season", "Season")}{head("w", "Record", true)}{head("pct", "Pct.", true)}{head("coach", "Coach")}<th className="num">League</th><th>How it ended</th></tr></thead>
                <tbody>
                  {list.map((s) => {
                    const href = linkFor(s);
                    return (
                      <tr key={s.season} className={s.live ? "us" : ""}>
                        <td className="strong">{href ? <a href={href}>{s.season}</a> : s.season}</td>
                        <td className="num">{Number.isFinite(s.w) ? `${s.w}-${s.l}` : <span className="muted">{s.postseason && /^No season/.test(s.postseason) ? "No season" : "Record not found"}</span>}</td>
                        <td className="num">{Number.isFinite(s.w) && s.w + s.l ? (s.w / (s.w + s.l)).toFixed(3).replace(/^0/, "") : ""}</td>
                        <td>{s.coach}</td>
                        <td className="num">{s.league}</td>
                        <td>{s.finish && <span className="tag hot">{s.finish}</span>} <span className="muted">{s.postseason}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {list.length === 0 && <p className="note">No seasons match those filters.</p>}
            <p className="small muted" style={{ marginTop: 12 }}>A linked season opens its game by game page. Tap a column name to sort.</p>
          </Section>
        </>
      )}
    </>
  );
}
