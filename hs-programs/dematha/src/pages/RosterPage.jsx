// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { players, teamLeaders } from "../data/players";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { pageOn } from "../lib/derive";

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
  const page = (p) => players.find((x) => x.name === p.name && x.num === p.num);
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
                <thead><tr><th className="num">No.</th><th></th><th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      <td className="num jersey">{p.num}</td>
                      <td className="facecell">{page(p) && page(p).photo ? <a href={`/player/${page(p).slug}`}><img className="face sm" src={page(p).photo} alt={p.name} /></a> : <span className="face none sm" aria-hidden="true">{p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>}</td>
                      <td className="strong name">{page(p) ? <a href={`/player/${page(p).slug}`}>{p.name}</a> : p.name}{page(p) && page(p).hasStats && <span className="tag" style={{ marginLeft: 10 }}>Stats</span>}</td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="small muted" style={{ marginTop: 12 }}>{rosterSource} Tap a name for the player's page.</p>}
          </>
        )}
        {teamLeaders && teamLeaders.rows.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <div className="sec-head"><div><div className="kicker">{teamLeaders.note}</div><h2 className="h2" style={{ marginTop: 6 }}>Team leaders</h2></div></div>
            <div className="rows">
              {teamLeaders.rows.map((r) => { const pl = players.find((x) => x.name === r.who); return (
                <a className="row" key={r.label + r.who} href={pl ? `/player/${pl.slug}` : "/roster"}>
                  <div className="row-main"><div className="row-title">{r.who}</div><div className="row-meta">{r.label}</div></div><div className="row-end">{r.value}</div>
                </a>); })}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>Source: {teamLeaders.source}.</p>
          </div>
        )}
        <div className="btn-row">
          {pageOn("coaching") && <a className="btn btn-line" href="/coaching">Coaching staff</a>}
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}
        </div>
      </Section>
    </>
  );
}
