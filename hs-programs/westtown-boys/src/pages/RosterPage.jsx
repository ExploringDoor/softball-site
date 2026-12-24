// Varsity roster: a table, sortable by number, name or class.
import { useState } from "react";
import { site } from "../data/site";
import { roster, rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { pageOn, fmtDay } from "../lib/derive";
import { playerPath } from "./PlayerPage";
import { playerGames, playerSource, playerPhotos } from "../data/players";
import { Face } from "../shared/ui";
import { mediaDay } from "../data/photos";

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
  const anyPhoto = roster.some((p) => playerPhotos[p.name]);
  const tops = roster.flatMap((p) => (playerGames[p.name] || []).map((g) => ({ ...g, p }))).sort((x, y) => y.pts - x.pts || y.date.localeCompare(x.date)).slice(0, 6);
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
                      <td className="strong name"><a href={playerPath(p)} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>{anyPhoto && <Face name={p.name} photo={playerPhotos[p.name]} size="sm" />}<span>{p.name}</span></a></td>
                      {has("pos") && <td>{p.pos}</td>}
                      {has("ht") && <td>{p.ht}</td>}
                      {has("cls") && <td>{p.cls}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rosterSource && <p className="small muted" style={{ marginTop: 12 }}>{rosterSource}</p>}
            <p className="small muted" style={{ marginTop: 6 }}>Tap a name for that player's page.</p>
          </>
        )}
        {mediaDay.length > 0 && (
          <div style={{ marginTop: 34 }}>
            <div className="kicker">{site.season}</div>
            <h2 className="h2" style={{ margin: "8px 0 16px" }}>Media day</h2>
            <div className="md-set">
              {mediaDay.slice(0, 12).map((p) => <a href="/photos" key={p.src}><img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" /></a>)}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>{mediaDay.length} photos from the school's media day post, December 2026. The post does not name the players, so no picture is tied to a name.{pageOn("photos") && <> <a href="/photos">See them all</a></>}</p>
          </div>
        )}
        {tops.length > 0 && (
          <div style={{ marginTop: 34 }}>
            <div className="kicker">Published box scores</div>
            <h2 className="h2" style={{ margin: "8px 0 16px" }}>Top scoring games by current players</h2>
            <div className="rows">
              {tops.map((g, k) => (
                <a className="row club" href={playerPath(g.p)} key={g.p.name + g.date}>
                  <div className="club-rank">{k + 1}</div>
                  <Face name={g.p.name} photo={playerPhotos[g.p.name]} size="sm" />
                  <div className="row-main"><div className="row-title">{g.p.name}</div><div className="row-meta">{g.us > g.them ? "W" : "L"} {g.us}-{g.them} vs {g.opp}, {fmtDay(g.date)}</div></div>
                  <div className="row-end">{g.pts}</div>
                </a>
              ))}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>Source: {playerSource}. Only a few games have a published box score, so this is a list of single games, not season leaders.</p>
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
