// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter, Face } from "../shared/ui";
import { players, playerSlug, playersThrough } from "../data/players";
import { fmtDay } from "../lib/derive";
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
  const lines = roster.flatMap((p) => { const d = players[playerSlug(p.name)]; return d ? d.seasons.filter((s) => s.season === site.season).flatMap((s) => s.games.map((g) => ({ ...g, name: p.name, slug: playerSlug(p.name) }))) : []; })
    .filter((g) => Number.isFinite(g.pts)).sort((a, b) => b.pts - a.pts).slice(0, 6);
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
                <thead><tr><th className="num">No.</th><th aria-label="Photo" /><th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}</tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name}>
                      <td className="num jersey">{p.num}</td>
                      <td className="rface"><a href={`/player/${playerSlug(p.name)}`} tabIndex={-1} aria-hidden="true"><Face name={p.name} photo={(players[playerSlug(p.name)] || {}).photo} /></a></td>
                      <td className="strong name"><a href={`/player/${playerSlug(p.name)}`}>{p.name}</a></td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Tap a player for his page: bio, honors and every game line that has been printed for him.</p>
            {rosterSource && <p className="small muted" style={{ marginTop: 4 }}>{rosterSource}</p>}
            {lines.length > 0 && (
              <div className="month" style={{ marginTop: 34 }}>
                <h2 className="h2">Top printed scoring games, {site.season}</h2>
                <div className="rows">
                  {lines.map((g) => (
                    <a className="row" key={g.slug + g.date} href={`/player/${g.slug}`}>
                      <div className="rec-val">{g.pts}</div>
                      <div className="row-main"><div className="row-title">{g.name.replace(/ ".*?"/, "")}</div><div className="row-meta">{g.va} {g.opp}, {fmtDay(g.date, { month: "short", day: "numeric" })}. {g.res}</div></div>
                      <div className="row-end small-end">Page</div>
                    </a>
                  ))}
                </div>
                <p className="small muted" style={{ marginTop: 10 }}>From game stories and results lines, through {fmtDay(playersThrough)}. The team does not publish season stats, so this is a list of printed games, not a leaderboard.</p>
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
