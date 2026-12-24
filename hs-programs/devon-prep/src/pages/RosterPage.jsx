// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter, Pic } from "../shared/ui";
import { playerStats, teamLeaders, statsSource } from "../data/playerStats";
import { pageOn, slug } from "../lib/derive";

const CLS = { "Sr.": 4, "Jr.": 3, "So.": 2, "Fr.": 1 };
const sorters = {
  num: (a, b) => Number(a.num) - Number(b.num),
  name: (a, b) => a.name.split(" ").slice(-1)[0].localeCompare(b.name.split(" ").slice(-1)[0]),
  cls: (a, b) => (CLS[b.cls] || 0) - (CLS[a.cls] || 0) || Number(a.num) - Number(b.num),
};

const ppg = (name) => { const s = ((playerStats[name] || {}).seasons || []).find((x) => x.season === site.season); return s && s.gp ? (s.pts / s.gp).toFixed(1) : ""; };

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
                <thead><tr><th className="num">No.</th><th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}<th className="num">PPG</th><th className="col-go" /></tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      <td className="num jersey">{p.num}</td>
                      <td className="strong name"><a className="roster-link" href={`/player/${slug(p.name)}`}><Pic src={(playerStats[p.name] || {}).photo} name={p.name} className="sm" />{p.name}</a></td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                      <td className="num">{ppg(p.name)}</td>
                      <td className="num col-go"><a className="roster-go" href={`/player/${slug(p.name)}`} aria-label={`${p.name}: player page`}>Page</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="small muted" style={{ marginTop: 12 }}>{rosterSource} Tap a player for his page. Points a game are from {statsSource}, through Dec. 14, 2026.</p>}
            {teamLeaders.length > 0 && (
              <div style={{ marginTop: 34 }}>
                <div className="kicker">{site.season} so far</div>
                <h2 className="h2" style={{ margin: "8px 0 16px" }}>Team leaders</h2>
                <div className="rows">
                  {teamLeaders.map((l) => (
                    <a className="row" key={l.label} href={`/player/${slug(l.who)}`}>
                      <div className="row-main"><div className="row-title">{l.who}</div><div className="row-meta">{l.label}</div></div>
                      <div className="row-end">{l.value}</div>
                    </a>
                  ))}
                </div>
                <p className="small muted" style={{ marginTop: 12 }}>Source: {statsSource}, as posted Dec. 14, 2026.</p>
              </div>
            )}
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
