// Next level: every alumna playing in college this season with her latest box
// score line and its date, the season scoring list, this year's signees, and
// the college careers that are finished. Every number comes from alumni.js.
import { useState } from "react";
import { site } from "../data/site";
import { college, pros, signees, finished, alumniAsOf, albums } from "../data/alumni";
import { PageHead, Section, Stats, Empty, Filter, PageFigure, Face, Album } from "../shared/ui";
import { fmtDay, day, pageOn, plural, playerSlug } from "../lib/derive";

const D1 = /division i$/i;
const byLatest = (a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || (b.pts || 0) - (a.pts || 0) || a.name.localeCompare(b.name);
const sorters = {
  latest: byLatest,
  game: (a, b) => (b.pts || 0) - (a.pts || 0) || byLatest(a, b),
  season: (a, b) => (b.ppg || 0) - (a.ppg || 0) || byLatest(a, b),
};

// The numbers worth showing from one game: anything above zero.
export const cellsOf = (p) => [["PTS", p.pts], ["REB", p.reb], ["AST", p.ast]].filter(([, n]) => Number.isFinite(n) && n > 0);
// The best scoring game among those played in the week before the check date.
export const topLine = () => {
  const end = day(alumniAsOf).getTime();
  const recent = college.filter((p) => p.lineDate && end - day(p.lineDate).getTime() <= 7 * 86400000 && Number.isFinite(p.pts));
  return recent.sort((a, b) => b.pts - a.pts)[0] || null;
};

export default function NextLevelPage() {
  const [level, setLevel] = useState("all");
  const [sort, setSort] = useState("latest");
  const d1 = college.filter((p) => D1.test(p.level));
  const list = college.filter((p) => level === "all" || (level === "d1" ? D1.test(p.level) : !D1.test(p.level))).sort(sorters[sort]);
  const top = topLine();
  const scorers = [...college].filter((p) => p.ppg >= 5).sort((a, b) => b.ppg - a.ppg).slice(0, 8);
  const best = scorers[0];
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni tracker" title="Next Level"
        sub={college.length ? `${plural(college.length, "former " + site.mascotOne, "former " + site.mascot)} playing college basketball this season. Each line is her most recent game, with the date it was played.` : `${site.mascot} playing in college and beyond.`} />
      {college.length > 0 && (
        <Section>
          <Stats items={[
            { n: String(college.length), label: "Playing in college" },
            { n: String(d1.length), label: "In Division I" },
            { n: String(new Set(college.map((p) => p.school)).size), label: "Colleges" },
            { n: String(signees.length), label: "Signed for next year" },
          ]} />
          {top && (
            <div className="nl-top">
              <Face name={top.name} photo={top.photo} size="lg" />
              <div className="nl-top-num"><b>{top.pts}</b><span>Points</span></div>
              <div className="nl-top-main">
                <div className="kicker">Top line of the week</div>
                <div className="nl-top-name">{top.name}</div>
                <div className="row-meta">{top.school}, {fmtDay(top.lineDate, { month: "long", day: "numeric" })}. {top.line}{top.res ? ` (${top.res})` : ""}.</div>
              </div>
            </div>
          )}
        </Section>
      )}
      <Section title="Latest box scores" kicker={`Checked ${fmtDay(alumniAsOf)}`}>
        {college.length === 0 ? <Empty title="The tracker posts here">Alumni on college rosters are added as each one is confirmed.</Empty> : (
          <>
            <div className="tools">
              <Filter options={[["all", "All " + college.length], ["d1", "Division I"], ["other", "Other levels"]]} value={level} onChange={setLevel} label="Level" />
              <label className="pick"><span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="latest">Latest game</option><option value="game">Points in that game</option><option value="season">Season scoring</option></select>
              </label>
            </div>
            <div className="rows nl">
              {list.map((p) => {
                const cells = cellsOf(p);
                const big = cells.length > 0 && (p.pts || 0) + (p.reb || 0) + (p.ast || 0) >= 4;
                const Tag = p.url ? "a" : "div";
                return (
                  <Tag className="nl-row" key={p.name} {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <div className="nl-date"><span>{fmtDay(p.lineDate, { month: "short" })}</span><b>{fmtDay(p.lineDate, { day: "numeric" })}</b></div>
                    <div className="nl-who">
                      <Face name={p.name} photo={p.photo} />
                      <div>
                        <b>{p.name}</b>
                        <span>{[p.school, p.level].filter(Boolean).join(", ")}</span>
                        <span>{[p.pos, p.year, `${site.schoolShort} class of ${p.classOf}`].filter(Boolean).join(", ")}{p.path ? `. Before: ${p.path}` : ""}</span>
                      </div>
                    </div>
                    <div className="nl-game">
                      {big
                        ? <div className="nl-cells">{cells.map(([k, n]) => <div key={k}><b>{n}</b><span>{k}</span></div>)}{Number.isFinite(p.min) && <div className="min"><b>{p.min}</b><span>MIN</span></div>}</div>
                        : <div className="nl-line">{p.line}</div>}
                      <div className="nl-opp">{big ? <>{/ at /.test(p.line) ? "at" : "vs"} {p.opp}{p.res ? `, ${p.res}` : ""}</> : /\d-\d/.test(p.line) ? "" : p.res || ""}</div>
                    </div>
                    <div className="nl-season">
                      {p.season && <span>{p.season}</span>}
                      {p.honor && <em>{p.honor}</em>}
                    </div>
                  </Tag>
                );
              })}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Each row opens the page the line was read from (ESPN or the college's own site). Lines were last checked {fmtDay(alumniAsOf)}. Headshots are each college's official roster photo; a player without one shows her initials.</p>
          </>
        )}
      </Section>
      {scorers.length > 2 && (
        <Section title="Season scoring" kicker="Points per game in college, 2026-27">
          <div className="rows">
            {scorers.map((p, i) => (
              <div className="row club" key={p.name}>
                <div className="club-rank">{i + 1}</div>
                <Face name={p.name} photo={p.photo} size="sm" />
                <div className="row-main">
                  <div className="row-title">{p.name}</div>
                  <div className="row-meta">{p.school}</div>
                  <div className="club-bar"><i style={{ transform: `scaleX(${(p.ppg / best.ppg).toFixed(3)})` }} /></div>
                </div>
                <div className="row-end">{p.ppg.toFixed(1)}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      {signees.length > 0 && (
        <Section title="Signed for next year" kicker={`${site.season} seniors`}>
          <div className="cols-even">
            <div className="rows">
              {signees.map((p) => <a className="row" key={p.name} href={`/player/${playerSlug(p.name)}`}><Face name={p.name} photo={p.photo} /><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{site.schoolShort} class of 2027</div></div><div className="row-end">{p.school}</div></a>)}
            </div>
            <PageFigure id="nextlevel" />
          </div>
        </Section>
      )}
      {albums.length > 0 && (
        <Section title="From the school's albums" kicker="Before they left">
          <Album items={albums.filter((a) => !/signees/.test(a.src))} />
        </Section>
      )}
      {pros.length > 0 && (
        <Section title="The pros">
          <div className="rows">
            {pros.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">Class of {p.classOf}. {p.detail}</div></div><div className="row-end small-end">{p.league}</div></div>)}
          </div>
        </Section>
      )}
      {finished.length > 0 && (
        <Section title="Earlier classes" narrow>
          <div className="rows">
            {finished.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.detail}</div></div><div className="row-end small-end">Class of {p.classOf}</div></div>)}
          </div>
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("alumni") && <a className="btn" href="/alumni">All time greats</a>}{pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}{pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}</div></Section>
    </>
  );
}
