// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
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
  const list = roster.some((p) => p.num) ? [...roster].sort(sorters[sort]) : roster;
  const has = (k) => roster.some((p) => p[k]);
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title="Roster" sub={headCoach && headCoach.name ? `Head coach ${headCoach.name}.` : undefined} />
      <Section>
        {roster.length === 0 ? (
          <Empty title="Roster posts here">The {site.season} varsity roster will be listed after tryouts.</Empty>
        ) : (
          <>
            {has("num") && <div className="tools"><Filter options={[["num", "By number"], ["name", "By name"], ...(has("cls") ? [["cls", "By class"]] : [])]} value={sort} onChange={setSort} label="Sort the roster" /></div>}
            <div className="tbl-wrap">
              <table className="tbl roster">
                <thead><tr>{has("num") && <th className="num">No.</th>}<th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      {has("num") && <td className="num jersey">{p.num}</td>}
                      <td className="strong name">{p.name}</td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="note" style={{ marginTop: 18 }}>{rosterSource}</p>}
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
