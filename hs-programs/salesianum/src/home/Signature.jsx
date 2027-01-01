// THE SIGNATURE: Silent Night, told plainly. One section on the home page, and again on the
// history page. Facts are in src/data/story.js.
import { silentNight as s } from "../data/story";
import { Section, Result, Source, Prose } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

export default function Signature({ className = "field" }) {
  if (!s || !s.games || !s.games.length) return null;
  return (
    <Section className={`silent ${className}`} kicker={s.kicker} title={s.title}>
      <div className="silent-in">
        <div>
          <Prose className="lede" text={s.text} />
          <ol className="silent-count" aria-label={s.countNote}>
            {Array.from({ length: s.count }, (_, i) => <li key={i} className={i === s.count - 1 ? "on" : ""}>{i + 1}</li>)}
          </ol>
          <p className="silent-note">{s.countNote}</p>
        </div>
        <div>
          <div className="rows">
            {s.games.map((g) => {
              const season = `${Number(g.date.slice(0, 4))}-${String(Number(g.date.slice(0, 4)) + 1).slice(2)}`;
              const to = g.date > "2026-08" ? "/schedule" : pageOn(`season-${season}`) ? `/season-${season}` : "";
              const Row = to ? "a" : "div";
              return (
                <Row className="row" key={g.date} {...(to ? { href: to } : {})}>
                  <div className="row-main"><div className="row-title">{fmtDay(g.date)}</div><div className="row-meta">vs {g.opp}{g.note ? `. ${g.note}` : ""}</div></div>
                  <div className="row-end"><Result g={g} /></div>
                </Row>
              );
            })}
          </div>
          <Source>{s.source}</Source>
        </div>
      </div>
    </Section>
  );
}
