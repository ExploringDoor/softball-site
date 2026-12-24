// All time greats, every NBA and ABA player, alumni coaching now, and the hall of fame.
import { site } from "../data/site";
import { greats, pros, hall, sideline, photoCredits } from "../data/alumni";
import { PageHead, Section, Stats, Empty } from "../shared/ui";
import { pageOn } from "../lib/derive";

const inits = (name) => name.replace(/"[^"]+" /, "").split(" ").map((w) => w[0]).join("").slice(0, 2);
const Face = ({ p, lg }) => (p.photo
  ? <img className={`face${lg ? " lg" : ""}`} src={p.photo} alt={p.name} loading="lazy" />
  : <span className={`face none${lg ? " lg" : ""}`} aria-hidden="true">{inits(p.name)}</span>);

export default function AlumniPage() {
  const nba = pros.filter((p) => /NBA/.test(p.league));
  const other = pros.filter((p) => !/NBA/.test(p.league));
  return (
    <>
      <PageHead id="alumni" kicker="Alumni" title="All Time Greats" sub={`The players who built ${site.schoolShort} basketball, in the order they graduated.`} />
      <Section>
        <Stats items={[{ n: String(nba.length), label: "NBA and ABA players" }, { n: "12", label: "McDonald's All-Americans" }, { n: "3", label: "Olympic gold medalists" }, { n: "2", label: "Naismith Hall of Famers" }]} />
      </Section>
      <Section>
        {greats.length === 0 ? <Empty title="The list posts here">All time greats are added as each player's honors are confirmed.</Empty> : (
          <div>
            {greats.map((p) => (
              <div className="great withface" key={p.name}>
                <Face p={p} lg />
                <div>
                  <div className="yr">{p.classOf}</div>
                  <h2 className="h2" style={{ marginTop: 4 }}>{p.name}</h2>
                  {p.note && <p style={{ marginTop: 10, color: "var(--ink-soft)", maxWidth: 620 }}>{p.note}</p>}
                </div>
                <ul className="great-honors">{(p.honors || []).map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
      </Section>
      {nba.length > 0 && (
        <Section title={`${nba.length} Stags in the NBA and ABA`} kicker="As listed by Basketball-Reference">
          <div>
            {nba.map((p) => (
              <div className="pro-row" key={p.name}>
                <Face p={p} />
                <div><div className="row-title">{p.name}{p.now && <span className="now-dot">Playing now</span>}</div><div className="row-meta">{p.classOf ? `Class of ${p.classOf}. ` : ""}{p.detail}</div></div>
                <div className="row-end small-end">{p.league}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      {other.length > 0 && (
        <Section title="More Stags playing for pay">
          <div>
            {other.map((p) => (
              <div className="pro-row" key={p.name}>
                <Face p={p} />
                <div><div className="row-title">{p.name}</div><div className="row-meta">Class of {p.classOf}. {p.detail}</div></div>
                <div className="row-end small-end">{p.league}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      {sideline.length > 0 && (
        <Section title="Stags on the sideline" kicker="Alumni coaching now">
          <div>
            {sideline.map((p) => (
              <div className="pro-row" key={p.name}>
                <Face p={p} />
                <div><div className="row-title">{p.name}</div><div className="row-meta">{p.job}</div></div>
                <div className="row-end small-end">{p.classOf}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      {hall.length > 0 && (
        <Section title="Hall of fame">
          <div className="tbl-wrap">
            <table className="tbl"><thead><tr><th>Name</th><th>Honor</th><th className="num">Year</th></tr></thead>
              <tbody>{[...hall].sort((a, b) => a.inducted - b.inducted).map((h) => <tr key={h.name}><td className="strong">{h.name}</td><td>{h.role}</td><td className="num">{h.inducted}</td></tr>)}</tbody>
            </table>
          </div>
        </Section>
      )}
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>{pageOn("nextlevel") && <a className="btn" href="/nextlevel">Next level</a>}{pageOn("rosters") && <a className="btn btn-line" href="/rosters">Every Wootten roster</a>}{pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}</div>
        {photoCredits.length > 0 && pageOn("photos") && <p className="small muted" style={{ marginTop: 16 }}>Portraits are free licensed photos from Wikimedia Commons and college roster pages. <a href="/photos">Photo credits</a>.</p>}
      </Section>
    </>
  );
}
