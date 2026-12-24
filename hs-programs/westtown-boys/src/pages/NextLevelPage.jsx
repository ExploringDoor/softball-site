// Next level: every alumnus on a pro or college roster this season with his
// latest box score line and its date, the first round draft picks, and the
// careers that are finished. Every number comes from alumni.js.
import { useState } from "react";
import { site } from "../data/site";
import { college, pros, draft, collegeBefore, alumniAsOf } from "../data/alumni";
import { PageHead, Section, Stats, Empty, Filter, Face } from "../shared/ui";
import { fmtDay, day, pageOn, plural, ordinal } from "../lib/derive";

const D1 = /division i$/i;
const byLatest = (a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || (b.pts || 0) - (a.pts || 0) || a.name.localeCompare(b.name);
const byPoints = (a, b) => (b.pts ?? -1) - (a.pts ?? -1) || byLatest(a, b);
const cellsOf = (p) => [["PTS", p.pts], ["REB", p.reb], ["AST", p.ast]].filter(([, n]) => Number.isFinite(n) && n > 0);
const classLine = (p) => (p.classOf ? `${site.schoolShort} class of ${p.classOf}` : p.classNote || "");

// One player, one row: date, who, the game, the path.
function Row({ p, tier }) {
  const cells = cellsOf(p);
  const big = cells.length > 0 && (p.pts || 0) + (p.reb || 0) + (p.ast || 0) >= 4;
  const Tag = p.url ? "a" : "div";
  return (
    <Tag className="nl-row" {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
      <div className="nl-date">{p.lineDate ? <><span>{fmtDay(p.lineDate, { month: "short" })}</span><b>{fmtDay(p.lineDate, { day: "numeric" })}</b></> : <span>No game yet</span>}</div>
      <div className="nl-who">
        <Face name={p.name} photo={p.photo} />
        <div>
          <b>{p.name}</b>
          <span>{[p.school || p.team, tier].filter(Boolean).join(", ")}</span>
          <span>{[p.pos, p.year, classLine(p)].filter(Boolean).join(", ")}</span>
        </div>
      </div>
      <div className="nl-game">
        {big
          ? <div className="nl-cells">{cells.map(([k, n]) => <div key={k}><b>{n}</b><span>{k}</span></div>)}{Number.isFinite(p.min) && <div className="min"><b>{p.min}</b><span>MIN</span></div>}</div>
          : <div className="nl-line">{p.line || p.note || "No game line yet this season."}</div>}
        {big && <div className="nl-opp">{p.away ? "at" : "vs"} {p.opp}</div>}
      </div>
      <div className="nl-season">
        {p.detail && <span>{p.detail}</span>}
        {p.path && <span>{p.path}</span>}
        {big && p.note && <em>{p.note}</em>}
      </div>
    </Tag>
  );
}

export default function NextLevelPage() {
  const [level, setLevel] = useState("all");
  const [sort, setSort] = useState("latest");
  const active = pros.filter((p) => p.active);
  const earlier = pros.filter((p) => !p.active);
  const nba = pros.filter((p) => p.league === "NBA" || p.nba);
  const d1 = college.filter((p) => D1.test(p.level));
  const list = college.filter((p) => level === "all" || (level === "d1" ? D1.test(p.level) : !D1.test(p.level))).sort(sort === "game" ? byPoints : byLatest);
  const end = day(alumniAsOf).getTime();
  const top = [...active, ...college].filter((p) => p.lineDate && end - day(p.lineDate).getTime() <= 7 * 86400000 && Number.isFinite(p.pts)).sort(byPoints)[0] || null;
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni tracker" title="Next Level"
        sub={`${plural(active.length + college.length, "former " + site.mascotOne, "former " + site.mascot)} on pro and college rosters this season. Each line is that player's most recent game, with the date it was played.`} />
      <Section>
        <Stats items={[
          { n: String(nba.length), label: "Reached the NBA" },
          { n: String(draft.length), label: "First round draft picks" },
          { n: String(active.length), label: "Pros playing now" },
          { n: String(college.length), label: "In college this season" },
        ]} />
        {top && (
          <div className="nl-top">
            <Face name={top.name} photo={top.photo} size="lg" />
            <div className="nl-top-num"><b>{top.pts}</b><span>Points</span></div>
            <div className="nl-top-main">
              <div className="kicker">Top line of the week</div>
              <div className="nl-top-name">{top.name}</div>
              <div className="row-meta">{top.school || top.team}, {fmtDay(top.lineDate, { month: "long", day: "numeric" })}. {top.line}.</div>
            </div>
          </div>
        )}
      </Section>

      {draft.length > 0 && (
        <Section title="First round" kicker="NBA draft">
          <div className="rows">
            {[...draft].sort((a, b) => a.pick - b.pick).map((p) => (
              <div className="row club" key={p.name}>
                <div className="club-rank">{p.pick}</div>
                <Face name={p.name} photo={(pros.find((x) => x.name === p.name) || {}).photo} size="sm" />
                <div className="row-main">
                  <div className="row-title">{p.name}</div>
                  <div className="row-meta">{ordinal(p.pick)} pick, {p.year}. {p.team}. {p.college}{p.classOf ? `. ${site.schoolShort} class of ${p.classOf}` : ""}</div>
                </div>
                <div className="row-end">{p.year}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {active.length > 0 && (
        <Section title="Pros playing now" kicker={`Checked ${fmtDay(alumniAsOf)}`}>
          <div className="rows nl">
            {[...active].sort((a, b) => ["NBA", "G League", "Overseas pro"].indexOf(a.league) - ["NBA", "G League", "Overseas pro"].indexOf(b.league) || byLatest(a, b)).map((p) => <Row key={p.name} p={p} tier={p.league} />)}
          </div>
        </Section>
      )}

      <Section title="In college this season" kicker={`${d1.length} in NCAA Division I`}>
        {college.length === 0 ? <Empty title="The tracker posts here">Alumni on college rosters are added as each one is confirmed.</Empty> : (
          <>
            <div className="tools">
              <Filter options={[["all", "All " + college.length], ["d1", "Division I"], ["other", "Other colleges"]]} value={level} onChange={setLevel} label="Level" />
              <label className="pick"><span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="latest">Latest game</option><option value="game">Points in that game</option></select>
              </label>
            </div>
            <div className="rows nl">
              {list.map((p) => <Row key={p.name} p={p} tier={p.level} />)}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>A linked row opens that team's roster page. Lines were last checked {fmtDay(alumniAsOf)}, from each college's box scores, ESPN game logs and Eurobasket. A player with no free or official photo on file shows his initials. {pageOn("photos") && <a href="/photos#credits">Photo credits</a>}</p>
          </>
        )}
      </Section>

      {earlier.length > 0 && (
        <Section title="Played for pay" narrow>
          <div className="rows">
            {earlier.map((p) => (
              <div className="row" key={p.name}>
                <Face name={p.name} photo={p.photo} size="sm" />
                <div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{classLine(p) ? `${classLine(p)}. ` : ""}{p.detail}</div></div>
                <div className="row-end small-end">{p.league}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {collegeBefore.length > 0 && (
        <Section title="Played in college" narrow>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Player</th><th className="num">Class</th><th>College</th><th>Level</th></tr></thead>
              <tbody>
                {collegeBefore.map((p) => <tr key={p.name}><td className="strong">{p.name}</td><td className="num">{p.classOf || ""}</td><td>{p.schools}</td><td className="muted">{p.level}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>Named by the school or in a game story. This is not a complete list.</p>
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("alumni") && <a className="btn" href="/alumni">All time greats</a>}{pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}</div></Section>
    </>
  );
}
