// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { playerInfo, publishedHighs, publishedHighsSource } from "../data/players";
import { teamPhoto } from "../data/photos";
import { playerPath } from "../routes";
import { pageOn, slug, initials, fmtDay } from "../lib/derive";

const CLS = { "Sr.": 4, "Jr.": 3, "So.": 2, "Fr.": 1 };
const sorters = {
  num: (a, b) => Number(a.num) - Number(b.num),
  name: (a, b) => a.name.split(" ").slice(-1)[0].localeCompare(b.name.split(" ").slice(-1)[0]),
  cls: (a, b) => (CLS[b.cls] || 0) - (CLS[a.cls] || 0) || Number(a.num) - Number(b.num),
};

const face = (p) => {
  const info = playerInfo[slug(p.name)] || {};
  return info.photo ? <img className="rface" src={info.photo} alt="" loading="lazy" width="40" height="50" /> : <span className="rface none" aria-hidden="true">{initials(p.name, 2)}</span>;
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
            {teamPhoto && (
              <figure className="team-shot">
                <img src={teamPhoto.src} alt={teamPhoto.alt} width={teamPhoto.w} height={teamPhoto.h} />
                <figcaption><b>{teamPhoto.caption}</b><span>Photo: {teamPhoto.credit}</span></figcaption>
              </figure>
            )}
            <div className="tools"><Filter options={[["num", "By number"], ["name", "By name"], ...(has("cls") ? [["cls", "By class"]] : [])]} value={sort} onChange={setSort} label="Sort the roster" /></div>
            <div className="tbl-wrap">
              <table className="tbl roster">
                <thead><tr><th className="num">No.</th><th>Name</th>{has("pos") && <th>Pos.</th>}{has("ht") && <th>Ht.</th>}{has("cls") && <th>Class</th>}<th className="go"><span className="sr-only">Player page</span></th></tr></thead>
                <tbody>
                  {list.map((p) => (
                    <tr key={p.num + p.name} onClick={(e) => { if (!e.target.closest("a")) { const a = e.currentTarget.querySelector("a"); if (a) a.click(); } }}>
                      <td className="num jersey">{p.num}</td>
                      <td className="strong name"><a href={playerPath(p.name)}>{face(p)}<span>{p.name}</span></a></td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                      <td className="go"><a href={playerPath(p.name)} aria-label={`${p.name}, player page`}>Page</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="small muted" style={{ marginTop: 12 }}>{rosterSource} Tap a player for his page.</p>}
          </>
        )}
        <div className="btn-row">
          {pageOn("coaching") && <a className="btn btn-line" href="/coaching">Coaching staff</a>}
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}
        </div>
      </Section>
      {publishedHighs.length > 0 && (
        <Section kicker="In print so far" title="Top published games">
          <div className="highs">
            {publishedHighs.map((h) => (
              <a key={h.name} href={playerPath(h.name)}><b>{h.name}</b><span>{h.what}</span><i>{fmtDay(h.when)}, {h.opp}</i></a>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 12, maxWidth: 760 }}>{publishedHighsSource}</p>
          {pageOn("stats") && <div className="btn-row"><a className="btn btn-line" href="/stats">How the managers would keep every game</a></div>}
        </Section>
      )}
    </>
  );
}
