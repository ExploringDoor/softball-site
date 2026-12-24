// Next level: alumni playing in college, each with the latest box score line
// and the date of that game, then the pros.
import { site } from "../data/site";
import { college, pros, alumniAsOf, committed, alumniPhotoCredit, signingPhotos } from "../data/alumni";
import { PageHead, Section, Stats, Empty, Face } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

export default function NextLevelPage() {
  const levels = [...new Set(college.map((p) => p.level).filter(Boolean))];
  const sorted = [...college].sort((a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || "")) || a.name.localeCompare(b.name));
  return (
    <>
      <PageHead id="nextlevel" kicker="Alumni" title="Next Level" sub={`${site.mascot} playing in college and beyond.`} />
      {college.length + pros.length > 0 && <Section>
        <Stats className="two" items={[{ n: String(college.length), label: "Playing in college" }, { n: String(pros.length), label: "Played for pay" }, ...(levels.length > 0 ? [{ n: String(college.filter((p) => /division i$|d1|division 1$/i.test(p.level)).length), label: "In Division I" }, { n: String(new Set(college.map((p) => p.school)).size), label: "Colleges" }] : [])]} />
      </Section>}
      <Section title="In college this season">
        {college.length === 0 ? <Empty title="The tracker posts here">Alumni on college rosters are added as each one is confirmed.</Empty> : (
          <>
            <div className="rows">
              {sorted.map((p) => {
                const Tag = p.url ? "a" : "div";
                return (
                  <Tag className="alum tall has-face" key={p.name} {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <Face name={p.name} photo={p.photo} />
                    <b>{p.name}<small>{[p.school, p.level].filter(Boolean).join(", ")}</small><small>{[p.pos, p.year, p.classOf ? `${site.schoolShort} class of ${p.classOf}` : ""].filter(Boolean).join(", ")}</small></b>
                    <span className="ln">{p.line || <span className="muted">No game line confirmed yet.</span>}{p.season && <small>{p.season}</small>}</span>
                    <span className="dt">{p.lineDate ? fmtDay(p.lineDate, { month: "short", day: "numeric" }) : ""}</span>
                  </Tag>
                );
              })}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>The line shown is a recent game or the season line for each player, with the date it runs through. Last checked {fmtDay(alumniAsOf)}. {alumniPhotoCredit} A player without a photo gets his initials until a picture we are allowed to use turns up.</p>
          </>
        )}
      </Section>
      {committed && committed.length > 0 && (
        <Section title="Next up">
          <div className="rows">
            {committed.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">Senior on the {site.season} team</div></div><div className="row-end small-end">{p.school}</div></div>)}
          </div>
          <div className="champ-shot-pics" style={{ marginTop: 18 }}>
            {signingPhotos.map((p) => <figure key={p.src}><img src={p.src} alt={p.alt} loading="lazy" width={p.w} height={p.h} /><figcaption>{p.caption}</figcaption></figure>)}
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>College choices as reported by City of Basketball Love on Oct. 14, 2026. Signing day pictures from the program's own post of Nov. 14, 2026.</p>
        </Section>
      )}
      {pros.length > 0 && (
        <Section title="The pros">
          <div className="rows">
            {pros.map((p) => <div className="row" key={p.name}><Face name={p.name} photo={p.photo} /><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">Class of {p.classOf}. {p.detail}</div></div><div className="row-end small-end">{p.league}</div></div>)}
          </div>
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("alumni") && <a className="btn" href="/alumni">All time greats</a>}{pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}</div></Section>
    </>
  );
}
