// All-Catholic: every pick on the coaches' teams and the Daily News teams, with a
// search box and a team filter.
import { useState } from "react";
import { site } from "../data/site";
import { allCatholic, dailyNews } from "../data/honors";
import { PageHead, Section, Stats, Filter } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function HonorsPage() {
  const [team, setTeam] = useState("First team");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const first = allCatholic.filter((r) => r[1] === "First team");
  const list = allCatholic.filter((r) => (needle ? r[2].toLowerCase().includes(needle) : team === "all" || r[1] === team)).sort((a, b) => b[0] - a[0] || a[1].localeCompare(b[1]));
  const dn = dailyNews.filter((r) => !needle || r[2].toLowerCase().includes(needle)).sort((a, b) => b[0] - a[0]);
  const twice = Object.entries(first.reduce((a, r) => ({ ...a, [r[2]]: (a[r[2]] || 0) + 1 }), {})).filter(([, n]) => n > 1).map(([name]) => name);
  return (
    <>
      <PageHead id="honors" kicker="History" title="All-Catholic" sub={`Every ${site.schoolShort} player named to an All-Catholic team, with his league scoring line that season.`} />
      <Section>
        <Stats items={[
          { n: String(first.length), label: "First team picks" },
          { n: String(allCatholic.length), label: "Coaches' picks, all teams" },
          { n: String(dailyNews.length), label: "Daily News picks" },
          { n: String(twice.length), label: "Two time first teamers" },
        ]} />
        <p className="small muted" style={{ marginTop: 10 }}>Two time first team picks: {twice.join(", ")}.</p>
      </Section>
      <Section title="Coaches' All-Catholic teams, 1957 to 2022">
        <div className="tools">
          <input className="input search" type="search" placeholder="Search a name" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search All-Catholic picks" />
          {!needle && <Filter options={[["First team", "First"], ["Second team", "Second"], ["Third team", "Third"], ["all", "All"]]} value={team} onChange={setTeam} label="Team" />}
          <span className="label tools-count">{list.length} {list.length === 1 ? "pick" : "picks"}</span>
        </div>
        <div className="tbl-wrap">
          <table className="tbl tight">
            <thead><tr><th>Year</th><th>Player</th><th>Team</th><th className="num">Games</th><th className="num">Points</th><th className="num">Avg.</th></tr></thead>
            <tbody>
              {list.map((r) => <tr key={r[0] + r[1] + r[2]}><td className="strong">{r[0]}</td><td className="strong">{r[2]}</td><td>{r[1]}</td><td className="num">{r[3]}</td><td className="num">{r[4]}</td><td className="num">{r[5].toFixed(1)}</td></tr>)}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No coaches' pick matches "{q}".</p>}
        <p className="small muted" style={{ marginTop: 12 }}>Games, points and average are Catholic League regular season games that year. Source: Ted Silary's Catholic League files, through 2022. Teams for 2023 on will be added when a full list is published.</p>
      </Section>
      <Section title="Daily News All-Catholic, 1956 to 2019">
        <div className="tbl-wrap">
          <table className="tbl tight">
            <thead><tr><th>Year</th><th>Player</th><th>Team</th></tr></thead>
            <tbody>{dn.map((r) => <tr key={r[0] + r[1] + r[2]}><td className="strong">{r[0]}</td><td className="strong">{r[2]}</td><td>{r[1]}</td></tr>)}</tbody>
          </table>
        </div>
        {dn.length === 0 && <p className="note">No Daily News pick matches "{q}".</p>}
        <div className="btn-row">
          {pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}
          {pageOn("scorers") && <a className="btn btn-line" href="/scorers">Every scorer</a>}
          {pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}
        </div>
      </Section>
    </>
  );
}
