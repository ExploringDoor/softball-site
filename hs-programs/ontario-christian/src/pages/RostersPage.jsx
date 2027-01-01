// Every past roster: pick a team, or search a name across all of them. The teams are listed
// in data/rosters.js. Everyone on them, with the printed season line, loads when the page opens.
import { useState } from "react";
import { rosters, rostersNote } from "../data/rosters";
import { PageHead, Section, Stats, Pick, Search, Empty, Source, More } from "../shared/ui";
import { plural, pageOn } from "../lib/derive";
import { usePeople } from "../lib/archive";

const teams = [...rosters].sort((a, b) => b.season.localeCompare(a.season));
const withNames = teams.filter((t) => t.n > 0);
// "35 games, 1,103 points, 128 rebounds": only what the guide prints for that player.
const line = (p) => [p.g != null && plural(p.g, "game"), p.pts != null && plural(p.pts, "point"), p.reb != null && plural(p.reb, "rebound"), p.ast != null && plural(p.ast, "assist"), p.stl != null && plural(p.stl, "steal"), p.blk != null && plural(p.blk, "block")].filter(Boolean).join(", ");

export default function RostersPage() {
  const people = usePeople();
  const [season, setSeason] = useState(withNames.length ? withNames[0].season : "");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const team = teams.find((t) => t.season === season), players = (people && people[season]) || [];
  // One line per person, with every team that person was on.
  const found = new Map();
  if (needle.length > 1 && people) {
    for (const t of withNames) for (const p of people[t.season] || []) {
      if (!p.name.toLowerCase().includes(needle)) continue;
      const was = found.get(p.name) || { name: p.name, seasons: [], pts: 0, any: false };
      found.set(p.name, { ...was, seasons: [...was.seasons, t.season], pts: was.pts + (p.pts || 0), any: was.any || p.pts != null });
    }
  }
  const hits = [...found.values()];
  return (
    <>
      <PageHead id="rosters" kicker="History" title="Past Rosters" sub={`${plural(withNames.length, "team")} and everyone on them, from 1959-60 on.`} />
      {!team ? <Section narrow><Empty title="Past rosters post here">Teams are added as each roster is confirmed.</Empty></Section> : (
        <>
          <Section>
            <Stats items={[{ n: withNames.length, label: "Teams" }, { n: withNames.reduce((a, t) => a + t.n, 0), label: "Roster spots" }]} />
            <Source>{rostersNote}</Source>
          </Section>
          <Section>
            <div className="tools">
              <Search wide value={q} onChange={setQ} label="Search every roster" hint="Search a name" />
              {needle.length < 2 && <Pick label="Team" value={season} onChange={setSeason} options={withNames.map((t) => [t.season, t.season])} />}
            </div>
            {!people ? <p className="note">Loading the rosters.</p> : needle.length > 1 ? (
              <>
                <h2 className="h2 list-head">{plural(hits.length, "player")}</h2>
                <div className="rows two">{hits.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.seasons.join(", ")}</div></div>{p.any && <span className="row-end small">{plural(p.pts, "point")}</span>}</div>)}</div>
                {hits.length === 0 && <p className="note">No player matches "{q}".</p>}
              </>
            ) : (
              <>
                <div className="sec-head">
                  <div><h2 className="h2">{season}</h2><p className="row-meta">{[team.record, team.finish, team.coach && `Coach ${team.coach}`].filter(Boolean).join(". ")}</p></div>
                  {pageOn(`season-${season}`) && <a className="btn btn-line btn-sm" href={`/season-${season}`}>Game by game</a>}
                </div>
                <div className="rows two">
                  {players.map((p, i) => (
                    <div className="row" key={p.name + i}>
                      {players.some((x) => x.num) && <span className="roster-num">{p.num}</span>}
                      <div className="row-main"><div className="row-title">{p.name}</div>{line(p) && <div className="row-meta">{line(p)}</div>}</div>
                      <span className="row-end small">{[p.pos, p.ht, p.cls].filter(Boolean).join(", ")}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Section>
        </>
      )}
      <More items={[["This season's roster", "/roster"], ["Every season", "/seasons"], ["Who wore it", "/jerseys"], ["Honors", "/honors"]]} />
    </>
  );
}
