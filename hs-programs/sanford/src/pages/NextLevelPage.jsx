// Next level: alumni playing in college, each with the latest box score line and the
// date of that game, then the pros. Faces come from alumni.js, their credits from the Photos page.
import { site } from "../data/site";
import { college, pros, hall, alumniAsOf, played } from "../data/alumni";
import { PageHead, Section, Stats, Empty, Source, More } from "../shared/ui";
import { AlumFace, Credits } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { fmtDay } from "../lib/derive";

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
            <div className="row-meta">{[p.classOf && `Class of ${p.classOf}`, p.team, p.detail, hallTag(p.name)].filter(Boolean).join(". ")}</div>
            {p.line && <Line p={p} />}
          </div>
          <span className="row-end small">{p.league}</span>
        </div>
      ))}
    </div>
  );
};

export default function NextLevelPage() {
  const divisionOne = college.filter((p) => /division i$|d1|division 1$/i.test(p.level || "")).length;
  const sorted = [...college].sort((a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || a.name.localeCompare(b.name));
  const faces = mostlyFaces(college, (p) => alumFace(p.name, p.classOf));
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni" title="Next Level" sub={`${site.mascot} playing in college and beyond.`} />
      {college.length + pros.length > 0 && (
        <Section>
          <Stats items={[
            college.length > 0 && { n: college.length, label: "Playing in college" }, divisionOne > 0 && { n: divisionOne, label: "In Division I" },
            college.length > 1 && { n: new Set(college.map((p) => p.school)).size, label: "Colleges" }, pros.length > 0 && { n: pros.length, label: "Turned pro" },
          ]} />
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
                    <div>{p.line ? <Line p={p} /> : <span className="row-meta">First game line posts here.</span>}{p.season && <div className="row-meta">Season: {p.season}</div>}</div>
                  </Tag>
                );
              })}
            </div>
            <Source>The line shown is each player's most recent game, with its date.{alumniAsOf ? ` Last checked ${fmtDay(alumniAsOf)}.` : ""}</Source>
          </>
        )}
      </Section>
      {pros.length > 0 && <Section title="The pros"><ProRows list={pros} /></Section>}
      {played.length > 0 && (
        <Section title={`${played.length} ${site.mascot} on college rosters`} className="paper">
          <div className="rows two">
            {played.map((p) => (
              <div className="row" key={p.name}>
                <AlumFace name={p.name} classOf={p.classOf} size="sm" />
                <div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.school}</div></div>
                <div className="row-end small">{p.classOf ? `Class of ${p.classOf}` : ""}</div>
              </div>
            ))}
          </div>
          <Source>Everyone a college roster page or the school ties to a college team, newest class first. The list is as long as the sources: most players before 2003 have not been traced yet.</Source>
        </Section>
      )}
      <Section><Credits link /></Section>
      <More items={[["All time greats", "/alumni"], ["1,000 point club", "/thousand"], ["Honors", "/honors"], ["Past rosters", "/rosters"]]} />
    </>
  );
}
