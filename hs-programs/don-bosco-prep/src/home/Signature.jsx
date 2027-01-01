// THE ONE BLOCK ONLY THIS PROGRAM HAS: the first two basketball numbers the school has retired,
// both in December 2026. Told plainly: the number, the player, the night, the score of that
// night's game (from schedule.js) and where he plays now (from alumni.js).
import { retired, retiredSource } from "../data/jerseys";
import { pros } from "../data/alumni";
import { Section, Buttons, Source, whole } from "../shared/ui";
import { AlumFace } from "../shared/photos";
import { allGames, dayOf, hasScore, outcome, fmtDay } from "../lib/derive";

const long = { month: "long", day: "numeric", year: "numeric" };

export default function Signature({ className = "band" }) {
  if (!retired.length) return null;
  return (
    <Section className={`retired ${className}`} kicker="Retired numbers" title={`The first ${retired.length === 2 ? "two" : retired.length} numbers on the wall`}>
      <div className="retired-list">
        {retired.map((r) => {
          const g = allGames.find((x) => dayOf(x.iso) === r.date && hasScore(x)), pro = pros.find((p) => p.name === r.name);
          return (
            <article className="retired-one" key={r.num}>
              <div className="retired-head">
                <AlumFace name={r.name} classOf={r.classOf} size="lg" />
                <div>
                  <div className="retired-num" aria-hidden="true">{r.num}</div>
                  <h3 className="h2">{r.name}</h3>
                  <p className="label">No. {r.num}, class of {r.classOf}<br />Retired {fmtDay(r.date, long)}</p>
                </div>
              </div>
              <p className="retired-text">{whole(r.text)}{g ? <> {whole(`That night the Ironmen ${outcome(g) === "W" ? "beat" : "lost to"} ${g.opp} ${g.result.us}-${g.result.them}.`)}</> : null}</p>
              {pro && <p className="retired-now"><b>Now: {pro.team}</b>{pro.line && <span>Latest game: {whole(pro.line)}, {fmtDay(pro.lineDate, { month: "short", day: "numeric" })}</span>}</p>}
            </article>
          );
        })}
      </div>
      <Source>{retiredSource}</Source>
      <Buttons plain small items={[["Retired numbers", "/jerseys"], ["Ironmen at the next level", "/nextlevel"]]} />
    </Section>
  );
}
