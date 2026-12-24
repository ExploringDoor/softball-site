// All time greats, the pros and the hall of fame.
import { site } from "../data/site";
import { greats, pros, hall, hallName, hallNote, hallPhoto, hallExtra, greatsNote } from "../data/alumni";
import { PageHead, Section, Empty, Pic } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function AlumniPage() {
  return (
    <>
      <PageHead id="alumni" kicker="Alumni" title="All Time Greats" sub={`The players and coaches who built ${site.schoolShort} basketball.`} />
      <Section>
        {greats.length === 0 ? <Empty title="The list posts here">All time greats are added as each player's honors are confirmed.</Empty> : (
          <div className="greats">
            {greats.map((p, i) => (
              <div className="great" key={p.name}>
                <div className="great-n">{String(i + 1).padStart(2, "0")}{p.photo && <Pic src={p.photo} name={p.name} />}</div>
                <div>
                  <h2 className="h2">{p.name}</h2>
                  {(p.pos || p.classOf) && <div className="kicker" style={{ marginTop: 6 }}>{[p.pos, p.classOf ? `Class of ${p.classOf}` : ""].filter(Boolean).join(", ")}</div>}
                  {p.note && <p style={{ marginTop: 10, color: "var(--ink-soft)", maxWidth: 620 }}>{p.note}</p>}
                </div>
                <ul className="great-honors">{(p.honors || []).map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
        {greatsNote && greats.length > 0 && <p className="small muted" style={{ marginTop: 14 }}>{greatsNote}</p>}
      </Section>
      {pros.length > 0 && (
        <Section title="Played for pay">
          <div className="rows">{pros.map((p) => <div className="row" key={p.name}><div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">Class of {p.classOf}. {p.detail}</div></div><div className="row-end small-end">{p.league}</div></div>)}</div>
        </Section>
      )}
      {hall.length > 0 && (
        <Section title={hallName || "Hall of fame"}>
          {hallPhoto && (
            <figure className="wide-photo">
              <img src={hallPhoto.src} alt={hallPhoto.alt} loading="lazy" width={hallPhoto.w} height={hallPhoto.h} />
              <figcaption>{hallPhoto.caption}</figcaption>
            </figure>
          )}
          {hallExtra && (
            <figure className="wide-photo">
              <img src={hallExtra.src} alt={hallExtra.alt} loading="lazy" width={hallExtra.w} height={hallExtra.h} />
              <figcaption>{hallExtra.caption}</figcaption>
            </figure>
          )}
          <div className="tbl-wrap">
            <table className="tbl"><thead><tr><th>Name</th><th>Sport</th><th className="num">Inducted</th></tr></thead>
              <tbody>{[...hall].sort((a, b) => a.inducted - b.inducted).map((h) => <tr key={h.name + h.inducted}><td className="strong">{h.name}</td><td>{h.role}</td><td className="num">{h.inducted}</td></tr>)}</tbody>
            </table>
          </div>
          {hallNote && <p className="small muted" style={{ marginTop: 12 }}>{hallNote}</p>}
        </Section>
      )}
      <Section><div className="btn-row" style={{ marginTop: 0 }}>{pageOn("nextlevel") && <a className="btn" href="/nextlevel">Next level</a>}{pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}{pageOn("jerseys") && <a className="btn btn-line" href="/jerseys">Who wore it</a>}</div></Section>
    </>
  );
}
