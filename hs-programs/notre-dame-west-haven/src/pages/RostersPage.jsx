// Every past roster: pick a team, or search a name or a college across all of them.
import { useState } from "react";
import { rosters, rostersNote } from "../data/rosters";
import { PageHead, Section, Stats, Pick, Search, Empty, Source, More } from "../shared/ui";
import { plural, pageOn } from "../lib/derive";

const teams = rosters.map((t) => ({ ...t, players: t.players || [] })).sort((a, b) => b.season.localeCompare(a.season));
const names = (n) => teams.reduce((a, t) => a + t.players.filter(n).length, 0);

export default function RostersPage() {
  const [season, setSeason] = useState(teams.length ? teams[0].season : "");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const team = teams.find((t) => t.season === season);
  // One line per person, with every team that person was on.
  const people = new Map();
  if (needle.length > 1) {
    for (const t of teams) for (const p of t.players) {
      if (!`${p.name} ${p.college || ""}`.toLowerCase().includes(needle)) continue;
      const was = people.get(p.name) || { name: p.name, college: "", seasons: [] };
      people.set(p.name, { ...was, college: was.college || p.college || "", seasons: [...was.seasons, t.season] });
    }
  }
  const found = [...people.values()];
  return (
    <>
      <PageHead id="rosters" kicker="History" title="Past Rosters" sub={teams.length === 1 ? `The ${teams[0].season} team and everyone on it.` : `${plural(teams.length, "team")} and everyone on them.`} />
      {!team ? <Section narrow><Empty title="Past rosters post here">Teams are added as each roster is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[teams.length > 1 && { n: teams.length, label: "Teams" }, { n: names(() => true), label: "Roster spots" }, names((p) => p.college) > 0 && { n: names((p) => p.college), label: "Listed with a college" }]} />
            <Source>{rostersNote}</Source>
          </Section>
          <Section>
            <div className="tools">
              <Search wide value={q} onChange={setQ} label="Search every roster" hint="Search a name or a college" />
              {needle.length < 2 && <Pick label="Team" value={season} onChange={setSeason} options={teams.map((t) => [t.season, t.season])} />}
            </div>
            {needle.length > 1 ? (
              <>
                <h2 className="h2 list-head">{plural(found.length, "player")}</h2>
                <div className="rows two">{found.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.seasons.join(", ")}</div></div>{p.college && <span className="row-end small">{p.college}</span>}</div>)}</div>
                {found.length === 0 && <p className="note">No player matches "{q}".</p>}
              </>
            ) : (
              <>
                <div className="sec-head">
                  <div><h2 className="h2">{pageOn(`season-${season}`) ? <a href={`/season-${season}`}>{season}</a> : season}</h2><p className="row-meta">{[team.record, team.finish, team.coach && `Coach ${team.coach}`].filter(Boolean).join(". ")}</p></div>
                </div>
                <div className="rows two">
                  {team.players.map((p) => (
                    <div className="row" key={p.name}>
                      {team.players.some((x) => x.num) && <span className="roster-num">{p.num}</span>}
                      <div className="row-main"><div className="row-title">{p.name}</div>{p.college && <div className="row-meta">{p.college}</div>}</div>
                      <span className="row-end small">{[p.pos, p.ht, p.cls].filter(Boolean).join(", ")}</span>
                    </div>
                  ))}
                </div>
                {(team.staff || []).length > 0 && <p className="src">Staff: {team.staff.join("; ")}.</p>}
              </>
            )}
          </Section>
        </>
      )}
      <More items={[["This season's roster", "/roster"], ["Season by season", "/seasons"], ["Next level", "/nextlevel"], ["Honors", "/honors"]]} />
    </>
  );
}
