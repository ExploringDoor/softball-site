// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { pageOn } from "../lib/derive";

const CLS = { "Sr.": 5, "Jr.": 4, "So.": 3, "Fr.": 2, "8th": 1 };
const no = (p) => (p.num === "" || p.num == null ? 999 : Number(p.num));
const last = (p) => p.name.split(" ").slice(-1)[0];
const sorters = {
  num: (a, b) => no(a) - no(b) || last(a).localeCompare(last(b)),
  name: (a, b) => last(a).localeCompare(last(b)) || a.name.localeCompare(b.name),
  cls: (a, b) => (CLS[b.cls] || 0) - (CLS[a.cls] || 0) || no(a) - no(b) || last(a).localeCompare(last(b)),
};

export default function RosterPage() {
  const numbered = roster.some((p) => p.num);
  const [sort, setSort] = useState(numbered ? "num" : "name");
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
            <div className="tools"><Filter options={[...(numbered ? [["num", "By number"]] : []), ["name", "By name"], ...(has("cls") ? [["cls", "By class"]] : [])]} value={sort} onChange={setSort} label="Sort the roster" /></div>
            <div className="tbl-wrap">
              <table className="tbl roster">
                <thead><tr>{numbered && <th className="num">No.</th>}<th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      {numbered && <td className="num jersey">{p.num}</td>}
                      <td className="strong name">{p.name}</td>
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
        <div className="btn-row">
          {pageOn("coaching") && <a className="btn btn-line" href="/coaching">Coaching staff</a>}
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}
        </div>
      </Section>
    </>
  );
}
