// THE SIGNATURE: the one story only this program has, told plainly. Bruce Thornton started all
// 120 games of his four seasons, and Milton retired his jersey on December 16, 2025.
// Facts live in src/data/signature.js. The latest line comes from the pros list in alumni.js.
import { signature as s } from "../data/signature";
import { pros } from "../data/alumni";
import { Section, Stats, Buttons, Source, whole } from "../shared/ui";
import { fmtDay } from "../lib/derive";

export default function Signature({ className = "band" }) {
  if (!s || !s.title) return null;
  const now = pros.find((p) => p.name === s.title && p.line);
  return (
    <Section kicker={s.kicker} title={s.title} className={`signature ${className}`}>
      <div className="sig">
        <div>
          <p className="lede">{whole(s.lead)}</p>
          <Stats className="compact pairs" items={s.numbers} />
          {now && <p className="sig-now"><span className="label">Latest game, {fmtDay(now.lineDate)}</span>{whole(now.line)}</p>}
          <Buttons plain small items={s.buttons} />
        </div>
        <ul className="era-points wide">{s.dates.map((d) => <li key={d.date}><b>{d.date}</b><span>{whole(d.text)}</span></li>)}</ul>
      </div>
      <Source>Sources: the Atlanta Journal-Constitution, Appen Media, Sandy's Spiel and the Houston Rockets.</Source>
    </Section>
  );
}
