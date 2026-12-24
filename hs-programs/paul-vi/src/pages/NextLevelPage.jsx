// Next level: alumni playing in college, each with the latest box score line
// and the date of that game, then next season's signees, the pros and earlier
// college players. Pictures are real ones only (see the credits on the Photos page).
import { site } from "../data/site";
import { college, pros, signed, collegePast, alumniAsOf } from "../data/alumni";
import { PageHead, Section, Stats, Empty, Face } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

export default function NextLevelPage() {
  const sorted = [...college].sort((a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || a.name.localeCompare(b.name));
  const nba = pros.filter((p) => p.league === "NBA");
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni" title="Next Level" sub={`${site.mascot} playing in college and beyond.`} />
      {college.length + pros.length > 0 && <Section>
        <Stats items={[
          { n: String(college.length), label: "In Division I this season" },
          { n: String(new Set(college.map((p) => p.school)).size), label: "Colleges" },
          { n: String(nba.length), label: "Reached the NBA" },
          { n: String(pros.length), label: "Played for pay" },
        ]} />
      </Section>}
      <Section title="In college this season">
        {college.length === 0 ? <Empty title="The tracker posts here">Alumni on college rosters are added as each one is confirmed.</Empty> : (
          <>
            <div className="rows">
              {sorted.map((p) => {
                const Tag = p.url ? "a" : "div";
                return (
                  <Tag className="alum tall wf" key={p.name} {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <Face name={p.name} photo={p.photo} pos={p.photoPos} />
                    <b>{p.name}<small>{[p.school, p.year].filter(Boolean).join(", ")}</small><small>{[p.pos, p.classOf ? `${site.schoolShort} class of ${p.classOf}` : ""].filter(Boolean).join(", ")}</small></b>
                    <span className="ln">{p.line || <span className="muted">No game line confirmed yet.</span>}{p.season && <small>{p.season}</small>}</span>
                    <span className="dt">{p.lineDate ? fmtDay(p.lineDate, { month: "short", day: "numeric" }) : ""}</span>
                  </Tag>
                );
              })}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>The line shown is each player's most recent game on his ESPN game log, with its date. Tap a row to open the log. Last checked {fmtDay(alumniAsOf)}.</p>
          </>
        )}
      </Section>
      {signed.length > 0 && (
        <Section title="Signed for next season">
          <div className="rows">
            {signed.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{site.schoolShort} class of {p.classOf}</div></div><div className="row-end small-end">{p.school}</div></div>)}
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>From the school's signing day post of Nov. 13, 2026.</p>
        </Section>
      )}
      {pros.length > 0 && (
        <Section title="The pros">
          <div className="rows">
            {pros.map((p) => <div className="row prow" key={p.name}><Face name={p.name} photo={p.photo} pos={p.photoPos} /><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.classOf ? `Class of ${p.classOf}. ` : ""}{p.detail}</div></div><div className="row-end small-end">{p.league}</div></div>)}
          </div>
        </Section>
      )}
      {collegePast.length > 0 && (
        <Section title="Played Division I">
          <div className="tbl-wrap">
            <table className="tbl"><thead><tr><th>Player</th><th>College</th><th>Seasons</th><th className="num">Class</th></tr></thead>
              <tbody>{collegePast.map((p) => <tr key={p.name}><td className="strong">{p.name}</td><td>{p.school}</td><td>{p.years}</td><td className="num">{p.classOf || ""}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>The program counts more than 90 players who went on to play in college. This table holds the ones confirmed so far against a college's own records; the full list goes here.</p>
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("alumni") && <a className="btn" href="/alumni">All time greats</a>}{pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}{pageOn("photos") && <a className="btn btn-line" href="/photos">Photo credits</a>}</div></Section>
    </>
  );
}
