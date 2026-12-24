// All-Catholic selections, Markward Award winners, All-City picks and national
// honors. The All-Catholic table has a search box and a team filter.
import { useState } from "react";
import { site } from "../data/site";
import { allCatholic, markwardLeague, markwardCity, allCity, otherHonors, honorsThrough } from "../data/honors";
import { PageHead, Section, Stats, Filter } from "../shared/ui";
import { pageOn } from "../lib/derive";

const TEAMS = [["all", "All teams"], ["First", "First team"], ["Second", "Second team"], ["Third", "Third team"]];

export default function HonorsPage() {
  const [team, setTeam] = useState("all");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const list = allCatholic.filter((r) => (team === "all" || r.team === team) && (!needle || `${r.name} ${r.year}`.toLowerCase().includes(needle)));
  const firsts = allCatholic.filter((r) => r.team === "First");
  const cityYears = new Set(markwardCity.map((m) => m.year));
  return (
    <>
      <PageHead id="honors" kicker="History" title="All-Catholic and Honors" sub={`Every ${site.mascotOne} named to the coaches' All-Catholic teams since 1941, plus the Markward Award winners, the All-City picks and the retired numbers.`} />
      <Section>
        <Stats items={[
          { n: String(allCatholic.length), label: "All-Catholic selections" },
          { n: String(firsts.length), label: "First team picks" },
          { n: String(markwardLeague.length), label: "Markward Award winners" },
          { n: String(allCity.length), label: "First team All-City players" },
        ]} />
        <p className="small muted" style={{ marginTop: 10 }}>{honorsThrough}</p>
      </Section>
      <Section title="Retired numbers and national honors">
        <div className="rows">
          {otherHonors.map((h) => <div className="row" key={h.what + h.who}><div className="row-main"><div className="row-title">{h.who}</div><div className="row-meta">{h.what}</div></div></div>)}
        </div>
      </Section>
      <Section title="The Markward Award" kicker="Named for Roman coach Billy Markward">
        <p className="lede" style={{ maxWidth: 760, marginBottom: 22 }}>The Markward Club has named a Catholic League player of the year since 1947. Roman has won it {markwardLeague.length} times, more than any other school, and {markwardCity.length} of those winners were also the city's overall player of the year.</p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Year</th><th>Player</th><th>Award</th></tr></thead>
            <tbody>
              {[...markwardLeague].sort((a, b) => b.year - a.year).map((m) => (
                <tr key={m.year}><td className="strong">{m.year}</td><td className="strong" style={{ whiteSpace: "normal" }}>{m.name}</td><td>{cityYears.has(m.year) ? <><span className="tag hot">City player of the year</span> <span className="muted">and Catholic League winner</span></> : <span className="muted">Catholic League winner</span>}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="First team All-City">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Player</th><th>Years</th></tr></thead>
            <tbody>{allCity.map((p) => <tr key={p.name}><td className="strong" style={{ whiteSpace: "normal" }}>{p.name}</td><td>{p.years}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section title="Every All-Catholic selection" kicker="Coaches' teams, 1941 to 2022">
        <div className="tools">
          <input className="input search wide" type="search" placeholder="Search a player or a year" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the All-Catholic selections" />
          <Filter options={TEAMS} value={team} onChange={setTeam} label="Team" />
          <span className="label tools-count">{list.length} of {allCatholic.length}</span>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Year</th><th>Player</th><th>Team</th><th className="num">League games</th><th className="num">Points</th><th className="num">Avg.</th></tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.year + r.name + r.team}>
                  <td className="strong">{r.year}</td>
                  <td className="strong" style={{ whiteSpace: "normal" }}>{r.name}</td>
                  <td>{r.team === "First" ? <span className="tag hot">First</span> : <span className="tag">{r.team}</span>}</td>
                  <td className="num">{r.g}</td><td className="num">{r.pts}</td><td className="num">{r.avg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No selection matches "{q}".</p>}
        <p className="small muted" style={{ marginTop: 12 }}>Games, points and averages are for Catholic League regular season games in the year of the selection.</p>
        <div className="btn-row">
          {pageOn("records") && <a className="btn" href="/records">Record book</a>}
          {pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}
          {pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}
        </div>
      </Section>
    </>
  );
}
