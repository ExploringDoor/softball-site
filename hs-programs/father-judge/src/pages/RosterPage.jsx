// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { players, slugOf } from "../data/players";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter, Face } from "../shared/ui";
import { pageOn } from "../lib/derive";

const CLS = { "Sr.": 4, "Jr.": 3, "So.": 2, "Fr.": 1 };
const sorters = {
  num: (a, b) => Number(a.num) - Number(b.num),
  name: (a, b) => a.name.split(" ").slice(-1)[0].localeCompare(b.name.split(" ").slice(-1)[0]),
  cls: (a, b) => (CLS[b.cls] || 0) - (CLS[a.cls] || 0) || Number(a.num) - Number(b.num) || Number(String(b.ht).replace("-", ".")) - Number(String(a.ht).replace("-", ".")),
};

export default function RosterPage() {
  const hasNum = roster.some((p) => p.num);
  const [sort, setSort] = useState(hasNum ? "num" : "cls");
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
            <div className="tools"><Filter options={[...(hasNum ? [["num", "By number"]] : []), ["name", "By name"], ...(has("cls") ? [["cls", "By class"]] : [])]} value={sort} onChange={setSort} label="Sort the roster" /></div>
            <div className="tbl-wrap">
              <table className="tbl roster">
                <thead><tr>{hasNum && <th className="num">No.</th>}<th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      {hasNum && <td className="num jersey">{p.num}</td>}
                      <td className="strong name">{slugOf(p.name) ? <a className="roster-link" href={`/player/${slugOf(p.name)}`}><Face name={p.name} photo={(players.find((x) => x.name === p.name) || {}).photo} /><span>{p.name}<small>Stats and photos</small></span></a> : p.name}</td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="small muted" style={{ marginTop: 12 }}>{rosterSource}</p>}
          </>
        )}
        {roster.length > 0 && (
          <div style={{ marginTop: 34 }}>
            <h2 className="h2" style={{ marginBottom: 6 }}>From the box scores</h2>
            <p className="small muted" style={{ marginBottom: 14 }}>The best printed scoring line for each current Crusader who has one. Season stats have not been published, so these come from box scores in game stories.</p>
            <div className="rows">
              {players.filter((x) => x.log.length).map((x) => ({ x, g: x.log.reduce((a, b) => (b.pts > a.pts ? b : a)) })).sort((a, b) => b.g.pts - a.g.pts).map(({ x, g }) => (
                <a className="row" key={x.slug} href={`/player/${x.slug}`}>
                  <Face name={x.name} photo={x.photo} />
                  <div className="row-main"><div className="row-title">{x.name}</div><div className="row-meta">vs {g.opp}, {new Date(g.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div></div>
                  <div className="row-end">{g.pts} pts</div>
                </a>
              ))}
            </div>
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
