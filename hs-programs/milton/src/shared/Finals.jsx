// The state finals with their leading scorers (src/data/finals.js). season: only that season's final.
import { finals } from "../data/finals";
import { Section, Source, whole } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

const line = (p) => [p.reb != null && `${p.reb} reb`, p.ast != null && `${p.ast} ast`, p.blk != null && `${p.blk} blk`].filter(Boolean).join(", ");

export function FinalBox({ f, link = false }) {
  const won = f.us > f.them, to = `/season-${f.season}`;
  return (
    <div className="final-box" id={`final-${f.year}`}>
      <div className="final-head">
        <b className="final-year">{link && pageOn(`season-${f.season}`) ? <a href={to}>{f.year}</a> : f.year}</b>
        <div>
          <div className="final-score"><span className={won ? "win" : "loss"}>{won ? "Won" : "Lost"}</span> Milton {f.us}, {f.opp} {f.them}</div>
          <div className="row-meta">{whole(`${f.cls} state final. ${f.place}, ${fmtDay(f.date)}`)}</div>
        </div>
      </div>
      {f.quarters && (
        <div className="tbl-wrap">
          <table className="tbl final-q">
            <thead><tr><th>By quarter</th><th className="num">1</th><th className="num">2</th><th className="num">3</th><th className="num">4</th><th className="num">Final</th></tr></thead>
            <tbody>
              <tr><td className="strong">Milton</td>{f.quarters.us.map((q, i) => <td className="num" key={i}>{q}</td>)}<td className="num strong">{f.us}</td></tr>
              <tr><td>{f.opp}</td>{f.quarters.them.map((q, i) => <td className="num" key={i}>{q}</td>)}<td className="num">{f.them}</td></tr>
            </tbody>
          </table>
        </div>
      )}
      {f.leaders.length > 0 && (
        <>
          <h3 className="label final-lead">{f.leaders.length > 1 ? "Leading scorers" : "Leading scorer"}</h3>
          <ul className="final-lines">
            {f.leaders.map((p) => <li key={p.name}><span>{p.name}</span><b>{p.pts}</b><small>{line(p)}</small></li>)}
          </ul>
        </>
      )}
      <Source>{f.note}</Source>
    </div>
  );
}

export default function Finals({ season, title, className }) {
  const list = finals.filter((f) => !season || f.season === season);
  if (!list.length) return null;
  return (
    <Section title={title ?? (season ? "The state final" : "The five state finals")} className={className}>
      <div className="finals">{list.map((f) => <FinalBox key={f.year} f={f} link={!season} />)}</div>
    </Section>
  );
}
