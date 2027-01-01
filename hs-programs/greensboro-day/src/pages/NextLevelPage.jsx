// Next level: alumni playing in college, each with the latest box score line and the
// date of that game, then the pros. Faces come from alumni.js, their credits from the Photos page.
import { site } from "../data/site";
import { useState } from "react";
import { college, pros, hall, alumniAsOf, played, playedNote, collegeCount } from "../data/alumni";
import { PageHead, Section, Stats, Empty, Source, More } from "../shared/ui";
import { AlumFace, Credits } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { fmtDay, dots, plural } from "../lib/derive";

const day = (d) => fmtDay(d, { month: "short", day: "numeric" });
export const hallTag = (name) => { const h = hall.find((x) => x.name === name); return h ? `Hall of fame${h.inducted ? `, ${h.inducted}` : ""}` : ""; };

// "17 points, 9 rebounds vs Demo State": the numbers large, the opponent and the day under them.
export const Line = ({ p }) => {
  const [, nums, opp] = /^(.*?)(?:,?\s+((?:vs\.?|at|against)\s.+))?$/i.exec(p.line) || [null, p.line, ""];
  return <div className="alum-line"><b>{nums}</b>{(opp || p.lineDate) && <small>{[opp, p.lineDate && day(p.lineDate)].filter(Boolean).join(", ")}</small>}</div>;
};

// Everyone in list, one row each: the career, and the latest line of someone playing now.
export const ProRows = ({ list }) => {
  const faces = mostlyFaces(list, (p) => alumFace(p.name, p.classOf));
  return (
    <div className="rows">
      {list.map((p) => (
        <div className="row alum-row" key={p.name}>
          {faces && <AlumFace name={p.name} classOf={p.classOf} />}
          <div className="row-main">
            <div className="row-title">{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}</div>
            {/* The league stands under the name: beside the text a long one ("G League and overseas") squeezed the words into a three word column on a phone. */}
            {p.league && <div className="label alum-league">{p.league}</div>}
            <div className="row-meta">{dots([p.classOf && `Class of ${p.classOf}`, p.team, p.detail, hallTag(p.name)])}</div>
            {p.line && <Line p={p} />}
          </div>
        </div>
      ))}
    </div>
  );
};

export default function NextLevelPage() {
  const divisionOne = college.filter((p) => /division i$|d1|division 1$/i.test(p.level || "")).length;
  const sorted = [...college].sort((a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || a.name.localeCompare(b.name));
  // Official headshots exist for some of them only (several colleges close their picture folders to automated
  // readers). With three or more the faces show, and the others get the class year tile.
  const faces = mostlyFaces(college, (p) => alumFace(p.name, p.classOf)) || college.filter((p) => alumFace(p.name, p.classOf)).length >= 3;
  const [all, setAll] = useState(false), shownPlayed = all ? played : played.slice(0, 12);
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni" title="Next Level" sub={`${site.mascot} playing in college and beyond.`} />
      {college.length + pros.length > 0 && (
        <Section>
          {/* The big numbers are the school's own count. How many were found for this page is one small line. */}
          <Stats items={[
            { n: "90+", label: "Bengals who have played in college" },
            { n: "43 of 63", label: "Graduates from 2013 on who did" },
          ]} />
          <Source>{`Both as the school counted them on ${collegeCount.when}. The ${college.length} names below are the ones found so far on ${site.season} college rosters, ${divisionOne} of them in Division I.`}</Source>
        </Section>
      )}
      <Section title="In college this season">
        {college.length === 0 ? <Empty title="The tracker posts here">Alumni on college rosters are added as each one is confirmed.</Empty> : (
          <>
            <div className="rows">
              {sorted.map((p) => {
                const Tag = p.url ? "a" : "div";
                return (
                  <Tag className={`alum${faces ? "" : " no-face"}`} key={p.name + p.school} {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {faces && <AlumFace name={p.name} classOf={p.classOf} />}
                    <div><span className="row-title">{p.name}</span><div className="row-meta">{[p.school, p.level].filter(Boolean).join(", ")}<br />{[p.pos, p.year, p.classOf && `${site.schoolShort} class of ${p.classOf}`].filter(Boolean).join(", ")}</div></div>
                    <div>{p.line && <Line p={p} />}{p.season && <div className="row-meta">Season: {p.season}</div>}{p.note && <div className="row-meta alum-here">{p.note}.</div>}</div>
                  </Tag>
                );
              })}
            </div>
            {sorted.some((p) => p.line) && <Source>The line shown is the latest game found for each player in which he scored, with its date, from the college's own box score or ESPN. Season averages are through each team's last game of December 2026.{alumniAsOf ? ` Last checked ${fmtDay(alumniAsOf)}.` : ""}</Source>}
          </>
        )}
      </Section>
      {pros.length > 0 && <Section title="The pros" className="deep"><ProRows list={pros} /></Section>}
      {played.length > 0 && (
        <Section title={`${played.length} more who played in college`}>
          <div className="rows two">
            {shownPlayed.map((p) => (
              <div className="row" key={p.name + p.school}>
                {alumFace(p.name, p.classOf) && <AlumFace name={p.name} classOf={p.classOf} />}
                <div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{dots([p.school, p.note])}</div></div>
                {p.classOf && <div className="row-end"><small>Class of</small>{p.classOf}</div>}
              </div>
            ))}
          </div>
          {shownPlayed.length < played.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(played.length, "player")}</button></div>}
          <Source>{playedNote}</Source>
        </Section>
      )}
      <Section><Credits link /></Section>
      <More items={[["All time greats", "/alumni"], ["Honors", "/honors"], ["The Invitational", "/invitational"], ["Head coach", "/coach"]]} />
    </>
  );
}
