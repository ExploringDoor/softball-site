// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter, Face } from "../shared/ui";
import { figures } from "../data/photos";
import { players, leaders } from "../data/players";
import { pageOn, playerSlug } from "../lib/derive";

const CLS = { "Sr.": 5, "Jr.": 4, "So.": 3, "Fr.": 2, "8th": 1 };
const no = (p) => (p.num === "" || p.num == null ? 999 : Number(p.num));
const last = (p) => p.name.split(" ").slice(-1)[0];
const sorters = {
  num: (a, b) => no(a) - no(b) || last(a).localeCompare(last(b)),
  name: (a, b) => last(a).localeCompare(last(b)) || a.name.localeCompare(b.name),
  cls: (a, b) => (CLS[b.cls] || 0) - (CLS[a.cls] || 0) || no(a) - no(b) || last(a).localeCompare(last(b)),
};

export default function RosterPage() {
  const [sort, setSort] = useState("num");
  const list = [...roster].sort(sorters[sort]);
  const has = (k) => roster.some((p) => p[k]);
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title="Roster" sub={headCoach && headCoach.name ? `Head coach ${headCoach.name}.` : undefined} />
      <Section>
        {figures.roster && roster.length > 0 && (
          <figure className="team-strip" style={{ marginBottom: 26 }}>
            <img src={figures.roster.src} alt={figures.roster.alt} width={figures.roster.w} height={figures.roster.h} decoding="async" />
            <figcaption>{figures.roster.caption}</figcaption>
          </figure>
        )}
        {roster.length === 0 ? (
          <Empty title="Roster posts here">The {site.season} varsity roster will be listed after tryouts.</Empty>
        ) : (
          <>
            <div className="tools"><Filter options={[["num", "By number"], ["name", "By name"], ...(has("cls") ? [["cls", "By class"]] : [])]} value={sort} onChange={setSort} label="Sort the roster" /></div>
            <div className="tbl-wrap">
              <table className="tbl roster">
                <thead><tr><th className="num">No.</th><th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      <td className="num jersey">{p.num}</td>
                      <td className="strong name"><a className="pl-link" href={`/player/${playerSlug(p.name)}`}><Face name={p.name} photo={(players[p.name] || {}).photo} size="sm" /><span>{p.name}</span></a></td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Tap a player for her page.</p>
            {rosterSource && <p className="small muted" style={{ marginTop: 6 }}>{rosterSource}</p>}
          </>
        )}
        {leaders && leaders.rows.length > 0 && roster.length > 0 && (
          <div className="month">
            <div className="sec-head"><h2 className="h2">Team leaders, {leaders.season}</h2><span className="label">Published numbers only</span></div>
            <div className="rows">
              {leaders.rows.map((r) => (
                <a className="row" key={r.label} href={`/player/${playerSlug(r.who)}`}>
                  <div className="row-main"><div className="row-title">{r.who}</div><div className="row-meta">{r.label}</div></div>
                  <div className="row-end">{r.value}</div>
                </a>
              ))}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>{leaders.source} {leaders.note}</p>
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
