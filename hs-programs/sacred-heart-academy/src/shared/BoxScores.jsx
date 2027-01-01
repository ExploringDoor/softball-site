// The official KHSAA box scores of one season's Sweet 16 games (src/data/boxes.js): one line per
// game that opens the whole Sacred Heart box. A phone shows points, rebounds, assists and field goals.
import { boxes } from "../data/boxes";
import { site } from "../data/site";
import { Section, Fold, PlayerName, Source } from "./ui";
import { fmtDay } from "../lib/derive";

export const boxesOf = (season) => boxes.filter((b) => b.season === season);
const roundWords = (r) => (r === "Final" ? "State final" : `Sweet 16 ${r.toLowerCase()}`);

export default function BoxScores({ season }) {
  const list = boxesOf(season);
  if (!list.length) return null;
  return (
    <Section title={list.length > 1 ? "Sweet 16 box scores" : "Sweet 16 box score"}>
      <div className="rows">
        {[...list].reverse().map((b) => {
          const total = (k) => b.players.reduce((a, p) => a + p[k], 0);
          return (
            <Fold key={b.date + b.opp} title={`${roundWords(b.round)}: ${site.schoolShort} ${b.us}, ${b.opp} ${b.them}`} meta={[fmtDay(b.date, { month: "long", day: "numeric", year: "numeric" }), b.place, b.att && `Attendance ${b.att.toLocaleString()}`].filter(Boolean).join(". ")} end={b.us > b.them ? "W" : "L"}>
              <div className="tbl-wrap">
                <table className="tbl kbox">
                  <thead><tr><th className="wide-only">No.</th><th>Player</th><th className="num wide-only">Min</th><th className="num">FG</th><th className="num wide-only">3PT</th><th className="num wide-only">FT</th><th className="num">Reb</th><th className="num">Ast</th><th className="num wide-only">Stl</th><th className="num wide-only">Blk</th><th className="num">Pts</th></tr></thead>
                  <tbody>
                    {b.players.map((p) => (
                      <tr key={p.no + p.name}>
                        <td className="wide-only">{Number(p.no)}</td>
                        <td className="strong"><PlayerName name={p.name} year={b.season} />{p.st && <small>Started</small>}</td>
                        <td className="num wide-only">{p.min}</td><td className="num">{p.fg}</td><td className="num wide-only">{p.three}</td><td className="num wide-only">{p.ft}</td>
                        <td className="num">{p.reb}</td><td className="num">{p.ast}</td><td className="num wide-only">{p.stl}</td><td className="num wide-only">{p.blk}</td><td className="num strong">{p.pts}</td>
                      </tr>
                    ))}
                    <tr className="kbox-total"><td className="wide-only" /><td className="strong">{site.schoolShort}</td><td className="num wide-only" /><td className="num" /><td className="num wide-only" /><td className="num wide-only" /><td className="num">{total("reb")}</td><td className="num">{total("ast")}</td><td className="num wide-only">{total("stl")}</td><td className="num wide-only">{total("blk")}</td><td className="num strong">{total("pts")}</td></tr>
                  </tbody>
                </table>
              </div>
              {b.qUs && <p className="src">By quarter: {site.schoolShort} {b.qUs.split(" ").slice(0, -1).join(", ")}{b.qThem ? `. ${b.opp} ${b.qThem.split(" ").slice(0, -1).join(", ")}` : ""}.</p>}
            </Fold>
          );
        })}
      </div>
      <Source>Official KHSAA box scores. Names are spelled as the KHSAA printed them. Rebounds, assists, steals and blocks in the last row are the players' lines added up.</Source>
    </Section>
  );
}
