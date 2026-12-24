// Every Morgan Wootten roster, 1956-57 to 2001-02: pick a year or search a name
// or a college across all 46 teams.
import { useMemo, useState } from "react";
import { rosters } from "../data/rosters";
import { PageHead, Section, Stats } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function RostersPage() {
  const [year, setYear] = useState(1965);
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const team = rosters.find((r) => r.year === year) || rosters[0];
  const lines = useMemo(() => rosters.reduce((a, r) => a + r.players.length, 0), []);
  const colleges = useMemo(() => new Set(rosters.flatMap((r) => r.players.map((p) => p.college).filter(Boolean))).size, []);
  const hits = useMemo(() => {
    if (needle.length < 2) return [];
    const by = new Map();
    for (const r of rosters) for (const p of r.players) {
      if (!`${p.name} ${p.college}`.toLowerCase().includes(needle)) continue;
      const k = `${p.name}|${p.college}`;
      if (!by.has(k)) by.set(k, { ...p, years: [] });
      by.get(k).years.push(r.year);
    }
    return [...by.values()].sort((a, b) => a.years[0] - b.years[0] || a.name.localeCompare(b.name));
  }, [needle]);
  return (
    <>
      <PageHead id="rosters" kicker="1956 to 2002" title="Every Wootten Roster" sub="Forty six teams, and the college each player went on to." />
      <Section>
        <Stats items={[{ n: String(rosters.length), label: "Teams" }, { n: lines.toLocaleString(), label: "Roster spots" }, { n: String(colleges), label: "Colleges" }, { n: "1,274-192", label: "Record" }]} />
      </Section>
      <Section title="Find a player or a college">
        <div className="tools">
          <input className="input search wide" type="search" placeholder="Search a name or a college" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search every roster" />
          {needle.length >= 2 && <span className="label tools-count">{hits.length} {hits.length === 1 ? "player" : "players"}</span>}
        </div>
        {needle.length >= 2 && (hits.length === 0 ? <p className="note">No player or college matches "{q}".</p> : (
          <div className="roster-cols">
            {hits.map((p) => (
              <div key={p.name + p.college}>
                <b>{p.name}</b>
                <span>{[p.college, p.years.length > 1 ? `${p.years[0]} to ${p.years[p.years.length - 1]}` : String(p.years[0])].filter(Boolean).join(". ")}</span>
              </div>
            ))}
          </div>
        ))}
      </Section>
      <Section title="Pick a team">
        <div className="yearbar" role="group" aria-label="Season ending year">
          {rosters.map((r) => <button type="button" key={r.year} className={`${r.year === year ? "on" : ""}${r.finish ? " t" : ""}`} aria-pressed={r.year === year} onClick={() => setYear(r.year)}>{String(r.year).slice(2)}</button>)}
        </div>
        <div className="sec-head">
          <div>
            <div className="kicker">{team.finish || "Morgan Wootten, head coach"}</div>
            <h2 className="h2" style={{ marginTop: 8 }}>{team.season} Stags, {team.record}</h2>
          </div>
          <span className="label">{team.players.length} players</span>
        </div>
        <div className="roster-cols">
          {team.players.map((p, i) => <div key={p.name + i}><b>{p.name}</b><span>{p.college || "College not listed"}</span></div>)}
        </div>
        {team.staff.length > 0 && <p className="small muted" style={{ marginTop: 14 }}>Also listed: {team.staff.join("; ")}.</p>}
        <p className="small muted" style={{ marginTop: 12 }}>Rosters, records and colleges as printed on the roster page of the Morgan Wootten documentary film site. Names are spelled as that page spells them. A blue line under a year marks a championship team.</p>
        <div className="btn-row">
          {pageOn("seasons") && <a className="btn" href="/seasons">Every season</a>}
          {pageOn("history") && <a className="btn btn-line" href="/history">Program history</a>}
          {pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}
        </div>
      </Section>
    </>
  );
}
