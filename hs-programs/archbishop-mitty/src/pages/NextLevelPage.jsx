// Next level: alumni playing in college, each with the latest box score line and the
// date of that game, then the pros. Faces come from alumni.js, their credits from the Photos page.
import { useState } from "react";
import { site } from "../data/site";
import { college, pros, hall, collegeNote } from "../data/alumni";
import { lettered, letteredNote } from "../data/lettered";
import { PageHead, Section, Stats, Source, Search, More, whole } from "../shared/ui";
import { AlumFace, Credits } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { fmtDay, dots, plural } from "../lib/derive";

const day = (d) => fmtDay(d, { month: "short", day: "numeric" });
export const hallTag = (name) => { const h = hall.find((x) => x.name === name); return h ? `Mitty Athletic Hall of Fame${h.inducted ? `, ${h.inducted}` : ""}` : ""; };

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

// Everybody on the school's list, newest class first, with a search box.
const FIRST = 20;
function Lettered() {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const needle = q.trim().toLowerCase();
  const list = lettered.filter((p) => !needle || `${p.name} ${p.college} ${p.classOf}`.toLowerCase().includes(needle));
  const shown = all || needle ? list : list.slice(0, FIRST);
  return (
    <Section title="Monarchs who played in college">
      <div className="tools">
        <Search wide value={q} onChange={setQ} label="Search the list" hint="Search a name, a college or a year" />
        <span className="label tools-count">{plural(list.length, "name")}</span>
      </div>
      <div className="rows two">
        {shown.map((p) => <div className="row" key={p.name + p.classOf}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.college}</div></div><div className="row-end">{p.classOf}</div></div>)}
      </div>
      {list.length === 0 && <p className="note">Nobody on the list matches that.</p>}
      {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "name")}</button></div>}
      <Source>{letteredNote}</Source>
    </Section>
  );
}

export default function NextLevelPage() {
  const divisionOne = college.filter((p) => /division i$/i.test(p.level || "")).length;
  // Newest class first, so the seniors of last spring open the page.
  const sorted = [...college].sort((a, b) => b.classOf - a.classOf || a.name.localeCompare(b.name));
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumnae" title="Next Level" sub={`${site.mascot} in college and in the pros.`} />
      <Section>
        <Stats items={[{ n: college.length, label: "In college now" }, { n: divisionOne, label: "In Division I" }, { n: lettered.length, label: "On the all time list" }]} />
      </Section>
      <Section title="In college this season">
        <div className="rows">
          {sorted.map((p) => (
            <a className="alum" key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">
              <AlumFace name={p.name} classOf={p.classOf} />
              <div><span className="row-title">{p.name}</span><div className="row-meta">{[p.school, p.level].filter(Boolean).join(", ")}<br />{[p.pos, p.year, `Mitty class of ${p.classOf}`].filter(Boolean).join(", ")}</div></div>
              <div>{p.line ? <Line p={p} /> : p.note ? <span className="row-meta">{p.note}</span> : null}{p.season && <div className="row-meta">Season: {p.season}</div>}{p.extra && <div className="row-meta">{whole(p.extra)}</div>}</div>
            </a>
          ))}
        </div>
        <Source>{`Lines and averages from the box scores on the colleges' own sites, each with its date. ${collegeNote}`}</Source>
      </Section>
      {pros.length > 0 && <Section title="After college"><ProRows list={pros} /></Section>}
      <Lettered />
      <Section><Credits link /></Section>
      <More items={[["All time greats", "/alumni"], ["Honors", "/honors"], ["Past rosters", "/rosters"], ["Record book", "/records"]]} />
    </>
  );
}
