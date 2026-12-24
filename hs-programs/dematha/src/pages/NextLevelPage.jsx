// Next level: alumni playing in college, each with the latest box score line
// and the date of that game, then the pros.
import { site } from "../data/site";
import { college, pros, alumniAsOf } from "../data/alumni";
import { PageHead, Section, Stats, Empty } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

export default function NextLevelPage() {
  const levels = [...new Set(college.map((p) => p.level).filter(Boolean))];
  const sorted = [...college].sort((a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || a.name.localeCompare(b.name));
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni" title="Next Level" sub={`${site.mascot} playing in college and beyond.`} />
      {college.length + pros.length > 0 && <Section>
        <Stats className="two" items={[{ n: String(college.length), label: "Playing in college" }, { n: String(pros.filter((p) => p.now).length), label: "In the pros now" }, ...(levels.length > 1 ? [{ n: String(college.filter((p) => /division i$|d1|division 1$/i.test(p.level)).length), label: "In Division I" }, { n: String(new Set(college.map((p) => p.school)).size), label: "Colleges" }] : [])]} />
      </Section>}
      <Section title="In college this season">
        {college.length === 0 ? <Empty title="The tracker posts here">Alumni on college rosters are added as each one is confirmed.</Empty> : (
          <>
            <div className="rows">
              {sorted.map((p) => {
                const Tag = p.url ? "a" : "div";
                return (
                  <Tag className="alum tall withface" key={p.name} {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {p.photo ? <img className="face" src={p.photo} alt={p.name} loading="lazy" /> : <span className="face none" aria-hidden="true">{p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>}
                    <b>{p.name}<small>{[p.school, p.level].filter(Boolean).join(", ")}</small><small>{[p.pos, p.year, p.classOf ? `${site.schoolShort} class of ${p.classOf}` : ""].filter(Boolean).join(", ")}</small></b>
                    <span className="ln">{p.line || <span className="muted">No game line confirmed yet.</span>}{p.season && <small>{p.season}</small>}</span>
                    <span className="dt">{p.lineDate ? fmtDay(p.lineDate, { month: "short", day: "numeric" }) : ""}</span>
                  </Tag>
                );
              })}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>The line shown is each player's most recent game, with its date. Last checked {fmtDay(alumniAsOf)}.</p>
          </>
        )}
      </Section>
      {pros.filter((p) => p.now).length > 0 && (
        <Section title="In the pros this season">
          <div>
            {pros.filter((p) => p.now).map((p) => (
              <div className="pro-row" key={p.name}>
                {p.photo ? <img className="face" src={p.photo} alt={p.name} loading="lazy" /> : <span className="face none" aria-hidden="true">{p.name.replace(/"[^"]+" /, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>}
                <div><div className="row-title">{p.name}</div><div className="row-meta">{p.classOf ? `Class of ${p.classOf}. ` : ""}{p.detail}</div></div>
                <div className="row-end small-end">{p.league}</div>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>Teams checked {fmtDay(alumniAsOf)}. Every Stag who reached the NBA or ABA is on the All Time Greats page.</p>
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("alumni") && <a className="btn" href="/alumni">All time greats</a>}{pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}</div></Section>
    </>
  );
}
