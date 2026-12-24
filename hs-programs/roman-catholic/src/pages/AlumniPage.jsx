// All time greats, the pros and the hall of fame.
import { site } from "../data/site";
import { greats, pros, hall } from "../data/alumni";
import { PageHead, Section, Empty, Face } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function AlumniPage() {
  return (
    <>
      <PageHead id="alumni" kicker="Alumni" title="All Time Greats" sub={`${greats.length} of the players who built ${site.schoolShort} basketball, in order of graduation.`} />
      <Section>
        {greats.length === 0 ? <Empty title="The list posts here">All time greats are added as each player's honors are confirmed.</Empty> : (
          <div className="greats">
            {[...greats].sort((a, b) => a.classOf - b.classOf).map((p, i) => (
              <div className="great" key={p.name}>
                <div className={`great-n${p.photo ? " has-face" : ""}`}>{p.photo ? <Face p={p} size="lg" /> : String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h2 className="h2">{p.name}</h2>
                  <div className="kicker" style={{ marginTop: 6 }}>{[p.pos, p.classOf ? `Class of ${p.classOf}` : ""].filter(Boolean).join(", ")}</div>
                  {p.note && <p style={{ marginTop: 10, color: "var(--ink-soft)", maxWidth: 620 }}>{p.note}</p>}
                </div>
                <ul className="great-honors">{(p.honors || []).map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
      </Section>
      {pros.length > 0 && (
        <Section title="In the pros">
          <div className="rows">{pros.map((p) => <div className="row" key={p.name}><Face p={p} /><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{p.classOf ? `Class of ${p.classOf}. ` : ""}{p.detail}</div></div><div className="row-end small-end">{p.league}</div></div>)}</div>
        </Section>
      )}
      {hall.length > 0 && (
        <Section title="Hall of fame">
          <div className="tbl-wrap">
            <table className="tbl"><thead><tr><th>Name</th><th>Years</th><th className="num">Inducted</th></tr></thead>
              <tbody>{[...hall].sort((a, b) => a.inducted - b.inducted).map((h) => <tr key={h.name}><td className="strong">{h.name}</td><td>{h.role}</td><td className="num">{h.inducted}</td></tr>)}</tbody>
            </table>
          </div>
        </Section>
      )}
      <Section><p className="small muted" style={{ marginBottom: 16 }}>Portraits are shown only where a real, freely licensed or official photo of the player is on file. {pageOn("photos") && <a href="/photos">Photo credits are on the Photos page.</a>}</p><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("nextlevel") && <a className="btn" href="/nextlevel">Next level</a>}{pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}{pageOn("jerseys") && <a className="btn btn-line" href="/jerseys">Who wore it</a>}</div></Section>
    </>
  );
}
