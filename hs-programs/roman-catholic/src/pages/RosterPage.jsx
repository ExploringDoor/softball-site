// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource, statsSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { pageOn, fmtDay } from "../lib/derive";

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
  const leaders = roster.filter((p) => (p.box || []).length).map((p) => ({ ...p, total: p.box.reduce((a, g) => a + g.pts, 0) })).sort((a, b) => b.total - a.total).slice(0, 5);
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
                <thead><tr>{has("num") && <th className="num">No.</th>}<th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}{has("slug") && <th className="num">Stats</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      {has("num") && <td className="num jersey">{p.num}</td>}
                      <td className="strong name">{p.slug ? <a href={`/player/${p.slug}`}>{p.name}</a> : p.name}</td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                      {has("slug") && <td className="num">{p.slug && <a className="rowlink" href={`/player/${p.slug}`}>{(p.box || []).length ? "Stats and page" : "Player page"}</a>}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="note" style={{ marginTop: 18 }}>{rosterSource}</p>}
          </>
        )}
        <figure className="roster-photo">
          <img src="/photos/christmas-eve-practice-2026.jpg" alt="The 2026-27 Cahillites warming up at center court of the 1890 gym" width="720" height="960" loading="lazy" />
          <figcaption>The 2026-27 team at its Christmas Eve practice. Photo from the team's Instagram.</figcaption>
        </figure>
        {leaders.length > 0 && (
          <div style={{ marginTop: 34 }}>
            <div className="kicker">Published scoring so far</div>
            <h2 className="h2" style={{ margin: "8px 0 14px" }}>Points leaders</h2>
            <div className="rows">
              {leaders.map((p) => <a className="row" key={p.slug} href={`/player/${p.slug}`}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.box.length} published box {p.box.length === 1 ? "score" : "scores"}</div></div><div className="row-end">{p.total}</div></a>)}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>Counted from published box scores only. Source: {statsSource.label}, through {fmtDay(statsSource.through)}.</p>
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
