// Coaching staff: the head coach on top, assistants as rows, then every head
// coach in program history.
import { site } from "../data/site";
import { headCoach, staff, coachHistory } from "../data/coaches";
import { PageHead, Section, Empty, Pic } from "../shared/ui";
import { coachRecord, pageOn } from "../lib/derive";

export default function CoachingPage() {
  const rec = coachRecord();
  const anyRec = coachHistory.some((c) => Number.isFinite(c.w));
  return (
    <>
      <PageHead id="coaching" kicker={site.season} title="Coaching Staff" />
      <Section>
        {headCoach && headCoach.name ? (
          <div className={`coach-top${headCoach.photo ? "" : " no-photo"}`}>
            {headCoach.photo && <img src={headCoach.photo} alt={headCoach.name} style={{ objectPosition: headCoach.photoPos || "50% 15%" }} />}
            <div>
              <div className="kicker">{headCoach.title || "Head Coach"}</div>
              <h2 className="h2" style={{ margin: "8px 0 10px" }}>{headCoach.name}</h2>
              <p className="lede">{headCoach.since ? `Leading the ${site.mascot} since ${headCoach.since}.` : null}{rec ? ` ${rec.w.toLocaleString()} career wins.` : ""}</p>
              {headCoach.bio && headCoach.bio[0] && <p style={{ marginTop: 12, color: "var(--ink-soft)", maxWidth: 640 }}>{headCoach.bio[0]}</p>}
              {pageOn("coach") && <div className="btn-row"><a className="btn" href="/coach">Coach {headCoach.name.split(" ").slice(-1)[0]}'s page</a></div>}
            </div>
          </div>
        ) : <Empty title="Head coach posts here">The staff for {site.season} will be listed here.</Empty>}
      </Section>
      <Section title="Staff">
        {staff.length ? (
          <div className="rows">
            {staff.map((c) => (
              <div className="row staff-row" key={c.name}>
                <Pic src={c.photo} name={c.name} />
                <div className="row-main"><div className="row-title">{c.name}</div>{c.note && <div className="row-meta">{c.note}</div>}</div>
                <div className="row-end small-end">{c.role}</div>
              </div>
            ))}
          </div>
        ) : <Empty>The assistant coaches for {site.season} will be listed here.</Empty>}
      </Section>
      {coachHistory.length > 0 && (
        <Section title="Every head coach">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Coach</th><th>Seasons</th>{anyRec && <th className="num">Record</th>}<th>Notes</th></tr></thead>
              <tbody>
                {[...coachHistory].reverse().map((c) => (
                  <tr key={c.name} className={c.current ? "us" : ""}>
                    <td className="strong">{c.name}</td><td style={{ whiteSpace: "nowrap" }}>{c.years}</td>
                    {anyRec && <td className="num">{Number.isFinite(c.w) ? `${c.w}-${c.l}` : "Not found"}</td>}<td className="muted" style={{ minWidth: 230 }}>{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>Coaches before 2005 have not been found in any source yet.</p>
          {pageOn("seasons") && <div className="btn-row"><a className="btn btn-line" href="/seasons">Every season</a></div>}
        </Section>
      )}
    </>
  );
}
