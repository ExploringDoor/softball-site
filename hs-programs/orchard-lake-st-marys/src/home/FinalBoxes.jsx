// The state finals that have a box score (src/data/finals.js): the score by quarter and every
// player's line as the MHSAA prints it. Used on the Championships page and on that season's page.
//   year   only that final (a season page). Left out: all of them, newest first
import { finalBoxes, finalBoxesNote } from "../data/finals";
import { site } from "../data/site";
import { Section, Source } from "../shared/ui";
import { fmtDay } from "../lib/derive";

const COLS = [["min", "Min", "wide"], ["fg", "FG", ""], ["three", "3FG", ""], ["ft", "FT", ""], ["reb", "Reb", ""], ["ast", "Ast", ""], ["stl", "Stl", "wide"], ["blk", "Blk", "wide"], ["pts", "Pts", "pts"]];
const show = (v) => (v == null || v === "" ? <span className="none">0</span> : v);

export default function FinalBoxes({ year, title = "The finals, line by line", className }) {
  const list = finalBoxes.filter((b) => !year || b.year === year).sort((a, b) => b.year - a.year);
  if (!list.length) return null;
  return (
    <Section title={title} className={className}>
      {list.map((b) => (
        <div className="final-box" key={b.year}>
          <h3 className="h3">{b.year} {b.cls} final: {site.schoolShort} {b.us}, {b.opp} {b.them}</h3>
          <p className="row-meta">{[fmtDay(b.date, { month: "long", day: "numeric", year: "numeric" }), b.site, b.attendance && `Attendance ${b.attendance.toLocaleString()}`].filter(Boolean).join(". ")}</p>
          <div className="tbl-wrap">
            <table className="tbl quarters">
              <thead><tr><th>By quarter</th>{b.quarters.us.map((_, i) => <th className="num" key={i}>{i + 1}</th>)}<th className="num">Final</th></tr></thead>
              <tbody>
                <tr className="us"><td className="strong">{site.schoolShort}</td>{b.quarters.us.map((q, i) => <td className="num" key={i}>{q}</td>)}<td className="num strong">{b.us}</td></tr>
                <tr><td>{b.opp}</td>{b.quarters.them.map((q, i) => <td className="num" key={i}>{q}</td>)}<td className="num strong">{b.them}</td></tr>
              </tbody>
            </table>
          </div>
          <div className="tbl-wrap">
            <table className="tbl boxscore">
              <thead><tr><th className="num wide">No.</th><th>Player</th>{COLS.map(([k, label, cls]) => <th className={`num ${cls}`} key={k}>{label}</th>)}</tr></thead>
              <tbody>
                {b.players.map((p) => (
                  <tr key={p.no + p.name}>
                    <td className="num wide">{p.no}</td><td className="strong">{p.name}</td>
                    {COLS.map(([k, , cls]) => <td className={`num ${cls}`} key={k}>{k === "pts" ? p.pts : ["fg", "three", "ft"].includes(k) ? (p[k] || <span className="none">0-0</span>) : show(p[k])}</td>)}
                  </tr>
                ))}
                <tr className="us">
                  <td className="num wide" /><td className="strong">Team</td>
                  {COLS.map(([k, , cls]) => <td className={`num ${cls}`} key={k}>{k === "pts" ? b.us : b.team[k] ?? ""}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          {b.dnp.length > 0 && <p className="src">Dressed and did not play: {b.dnp.join(", ")}.</p>}
        </div>
      ))}
      {!year && <Source>{finalBoxesNote}</Source>}
    </Section>
  );
}
