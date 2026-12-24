// All time greats, the pros and the hall of fame.
import { site } from "../data/site";
import { greats, pros, hall, photoCredits, photoNotes } from "../data/alumni";
import { PageHead, Section, Empty, Face } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function AlumniPage() {
  return (
    <>
      <PageHead id="alumni" kicker="Alumni" title="All Time Greats" sub={`The players and coaches who built ${site.schoolShort} basketball.`} />
      <Section>
        {greats.length === 0 ? <Empty title="The list posts here">All time greats are added as each player's honors are confirmed.</Empty> : (
          <div className="greats">
            {greats.map((p, i) => (
              <div className={`great${p.photo ? " has-face" : ""}`} key={p.name}>
                {p.photo ? <Face src={p.photo} name={p.name} size="lg" /> : <div className="great-n">{String(i + 1).padStart(2, "0")}</div>}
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
        <Section title="Played for pay">
          <div className="rows">{pros.map((p) => <div className="row" key={p.name}><Face src={p.photo} name={p.name} /><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">Class of {p.classOf}. {p.detail}</div></div><div className="row-end small-end">{p.league}</div></div>)}</div>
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
      {((photoCredits && photoCredits.length > 0) || (photoNotes && photoNotes.length > 0)) && (
        <Section title="Photo credits" narrow>
          <div className="credits">
            {(photoNotes || []).map((n) => <p key={n}>{n}</p>)}
            {(photoCredits || []).map((c) => <p key={c.url}>{c.person}: photo by {c.author}, {c.license}, <a href={c.url} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>{c.changed ? ". Cropped." : "."}</p>)}
          </div>
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("nextlevel") && <a className="btn" href="/nextlevel">Next level</a>}{pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}{pageOn("jerseys") && <a className="btn btn-line" href="/jerseys">Who wore it</a>}</div></Section>
    </>
  );
}
