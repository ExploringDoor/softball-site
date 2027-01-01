// THE SIGNATURE: the head coach's career wins, all of them at his own school. One plain section:
// the number as it stands after the latest final with the date it was counted, the next round
// number, and the milestone wins a source dates. When the number passes 900 the game that did it
// is named here by itself, from schedule.js.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { Section, CountUp, Bar, Buttons, Source } from "../shared/ui";
import { fmt, fmtDay, recText, scoreText, plural, versus, lastName } from "../lib/derive";
import { coachWins, howCounted } from "../lib/program";

const long = { month: "long", day: "numeric", year: "numeric" };

export default function Signature({ className }) {
  const c = headCoach, { rec, last, goal, reached } = coachWins();
  if (!rec) return null;
  const left = goal - rec.w, marks = [...(c.milestones || [])].reverse(), newest = reached[reached.length - 1];
  return (
    <Section className={`coach-wins ${className || ""}`}>
      <div className="cw">
        <div className="cw-num">
          <div className="kicker">Head coach {c.name}, class of {c.classOf}</div>
          <div className="big"><CountUp end={rec.w} /></div>
          <h2 className="h2">Career wins, every one at {site.schoolShort}</h2>
          <p className="cw-asof">{recText(rec)} as of {last ? fmt(last.iso, long) : `the end of ${c.careerBase.through}`}, in season {Number(site.season.slice(0, 4)) - Number(c.since.slice(0, 4)) + 1} as head coach.</p>
          {newest && <p className="cw-hit">Win {newest.n} came on {fmt(newest.game.iso, long)}, {scoreText(newest.game)} {versus(newest.game) === "at" ? "at" : "over"} {newest.game.opp}.</p>}
          {left <= 30 && <><Bar p={rec.w / goal} /><p className="chase-note">{plural(left, "win")} from {goal.toLocaleString()}.</p></>}
          <Buttons plain small items={[[`Coach ${lastName(c.name)}`, "/coach"], ["Every season", "/seasons"]]} />
        </div>
        <div className="cw-list">
          <div className="rows">
            {[...reached].reverse().map(({ n, game }) => (
              <div className="row" key={n}><div className="rec-val small">{n}</div><div className="row-main">Win {n}: {scoreText(game)} {versus(game) === "at" ? "at" : "over"} {game.opp}.<div className="row-meta">{fmt(game.iso, long)}</div></div></div>
            ))}
            {marks.map((m) => <div className="row" key={m.n}><div className="rec-val small">{m.n}</div><div className="row-main">{m.text}<div className="row-meta">{fmtDay(m.date)}</div></div></div>)}
          </div>
          <Source>{howCounted() || c.hereNote}</Source>
        </div>
      </div>
    </Section>
  );
}
