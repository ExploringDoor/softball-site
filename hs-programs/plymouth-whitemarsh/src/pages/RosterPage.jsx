// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { pageOn } from "../lib/derive";
import { players, playerMeta } from "../data/players";
import { totalsOf, playerPath } from "./PlayerPage";
import { fmtDay } from "../lib/derive";

const pageFor = (name) => players.find((x) => x.name === name);

const CLS = { "Sr.": 4, "Jr.": 3, "So.": 2, "Fr.": 1 };
const sorters = {
  num: (a, b) => Number(a.num) - Number(b.num),
  name: (a, b) => a.name.split(" ").slice(-1)[0].localeCompare(b.name.split(" ").slice(-1)[0]),
  cls: (a, b) => (CLS[b.cls] || 0) - (CLS[a.cls] || 0) || Number(a.num) - Number(b.num),
};

export default function RosterPage() {
  const [sort, setSort] = useState("num");
  const list = [...roster].sort(sorters[sort]);
  const has = (k) => roster.some((p) => p[k]);
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title="Roster" sub={headCoach && headCoach.name ? `Head coach ${headCoach.name}.` : undefined} />
      <Section>
        {roster.length === 0 ? (
          <Empty title="Roster posts here">The {site.season} varsity roster will be listed after tryouts.</Empty>
        ) : (
          <>
            <div className="tools"><Filter options={[["num", "By number"], ["name", "By name"], ...(has("cls") ? [["cls", "By class"]] : [])]} value={sort} onChange={setSort} label="Sort the roster" /></div>
            <div className="tbl-wrap">
              <table className="tbl roster">
                <thead><tr><th className="num">No.</th><th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}<th className="num">Pts</th></tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      <td className="num jersey">{p.num}</td>
                      <td className="strong name">{pageFor(p.name) ? <a href={playerPath(pageFor(p.name))}>{p.name}</a> : p.name}</td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                      <td className="num">{pageFor(p.name) && totalsOf(pageFor(p.name)).games ? totalsOf(pageFor(p.name)).pts : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="small muted" style={{ marginTop: 12 }}>{rosterSource} Tap a name for that player's page. Points are season totals from the league site's box scores through {fmtDay(playerMeta.through)}.</p>}
            <h2 className="h2" style={{ margin: "34px 0 14px" }}>Scoring leaders</h2>
            <div className="rows">
              {[...players].map((x) => ({ x, t: totalsOf(x) })).filter((r) => r.t.games).sort((a, b) => b.t.pts - a.t.pts).slice(0, 5).map(({ x, t }, i) => (
                <a className="row club" href={playerPath(x)} key={x.slug}>
                  <div className="club-rank">{i + 1}</div>
                  <div className="row-main"><div className="row-title">{x.name}</div><div className="row-meta">{t.games} games in the scoring, high of {t.high.pts}. {t.threes} 3 pointers, {t.ftm} of {t.fta} free throws.</div></div>
                  <div className="row-end">{t.pts}</div>
                </a>
              ))}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Total points through {playerMeta.games} games, counted from box scores printed by the league site.</p>
          </>
        )}
        <div className="btn-row">
          {pageOn("coaching") && <a className="btn btn-line" href="/coaching">Coaching staff</a>}
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}
        </div>
      </Section>
    </>
  );
}
