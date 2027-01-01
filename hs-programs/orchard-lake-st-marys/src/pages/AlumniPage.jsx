// All time greats with their faces, the pros and the hall of fame. Everybody has one entry:
// a great who turned pro or is in the hall of fame says so there and is left out below.
import { useState } from "react";
import { site } from "../data/site";
import { greats, pros, hall, standouts } from "../data/alumni";
import { PageHead, Section, Empty, More } from "../shared/ui";
import { AlumFace, Credits } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { ProRows, Line, hallTag } from "./NextLevelPage";
import { dots, stop, plural } from "../lib/derive";

const greatNames = new Set(greats.map((p) => p.name));
const morePros = pros.filter((p) => !greatNames.has(p.name)), proNames = new Set(morePros.map((p) => p.name));
const FIRST = 8; // greats and hall of famers shown before the button: a long list opens short
const moreHall = hall.filter((h) => !greatNames.has(h.name) && !proNames.has(h.name)).sort((a, b) => (a.inducted || 9999) - (b.inducted || 9999));

export default function AlumniPage() {
  const faces = mostlyFaces(greats, (p) => alumFace(p.name, p.classOf)), hallFaces = mostlyFaces(moreHall, (h) => alumFace(h.name));
  // An address with a name in it (/alumni#...) opens the whole list.
  const [all, setAll] = useState(() => window.location.hash.length > 1), [allHall, setAllHall] = useState(false), [allMore, setAllMore] = useState(false);
  const shown = all || greats.length < FIRST + 3 ? greats : greats.slice(0, FIRST);
  const shownHall = allHall || moreHall.length < FIRST * 2 + 5 ? moreHall : moreHall.slice(0, FIRST * 2);
  return (
    <>
      <PageHead id="alumni" kicker="Alumni" title="All Time Greats" sub={`The players and coaches who built ${site.schoolShort} basketball.`} />
      <Section>
        {greats.length === 0 ? <Empty title="The list posts here">All time greats are added as each player's honors are confirmed.</Empty> : (
          <div className="rows">
            {shown.map((p) => {
              const pro = pros.find((x) => x.name === p.name) || {};
              return (
                <div className={`great${faces ? "" : " no-face"}`} key={p.name}>
                  {faces && <AlumFace name={p.name} classOf={p.classOf} size="lg" />}
                  <div>
                    <h2 className="h2">{p.name}</h2>
                    <div className="label">{[p.pos, p.classOf && `Class of ${p.classOf}`, pro.league, hallTag(p.name)].filter(Boolean).join(", ")}</div>
                    {[p.note, dots([pro.team, pro.detail])].filter(Boolean).map((t) => <p key={t}>{stop(t)}</p>)}
                    {pro.line && <Line p={pro} />}
                  </div>
                  {(p.honors || []).length > 0 && <ul className="plain">{p.honors.map((h) => <li key={h}>{h}</li>)}</ul>}
                </div>
              );
            })}
          </div>
        )}
        {shown.length < greats.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(greats.length, "great")}</button></div>}
      </Section>
      {/* A second list for this program: the players of the title teams, who have no pictures. It opens short. */}
      {(standouts || []).length > 0 && (
        <Section title="From the championship teams">
          <div className="rows">
            {(allMore || standouts.length < FIRST + 3 ? standouts : standouts.slice(0, FIRST)).map((p) => (
              <div className="great no-face" key={p.name}>
                <div>
                  <h3 className="h2">{p.name}</h3>
                  <div className="label">{[p.pos, p.classOf && `Class of ${p.classOf}`].filter(Boolean).join(", ")}</div>
                  {p.note && <p>{stop(p.note)}</p>}
                </div>
                {(p.honors || []).length > 0 && <ul className="plain">{p.honors.map((h) => <li key={h}>{h}</li>)}</ul>}
              </div>
            ))}
          </div>
          {!allMore && standouts.length >= FIRST + 3 && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAllMore(true)}>Show all {standouts.length}</button></div>}
        </Section>
      )}
      {morePros.length > 0 && <Section title={morePros.length < pros.length ? "Also turned pro" : "The pros"}><ProRows list={morePros} /></Section>}
      {moreHall.length > 0 && (
        <Section title={moreHall.length < hall.length ? "Also in the hall of fame" : "Hall of fame"}>
          <div className="rows two">
            {shownHall.map((h) => (
              <div className="row" key={h.name}>
                {hallFaces && <AlumFace name={h.name} />}
                <div className="row-main"><div className="row-title">{h.name}</div><div className="row-meta">{h.role}</div></div>
                {h.inducted && <div className="row-end">{h.inducted}</div>}
              </div>
            ))}
          </div>
          {shownHall.length < moreHall.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAllHall(true)}>Show all {moreHall.length} in the hall of fame</button></div>}
        </Section>
      )}
      <Section><Credits link /></Section>
      <More items={[["Next level", "/nextlevel"], ["Honors", "/honors"], ["Record book", "/records"], ["Who wore it", "/jerseys"]]} />
    </>
  );
}
