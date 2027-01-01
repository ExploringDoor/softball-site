// One milestone bar: the head coach's wins at this school, counted from the season list and
// this season's results, against the next round number. Leaves itself out past the end.
import { headCoach } from "../data/coaches";
import { Section, Bar, Go } from "../shared/ui";
import { coachHere, recText, plural, lastName, lastResult, fmt } from "../lib/derive";

export default function CoachMark({ className = "" }) {
  const c = coachHere();
  if (!headCoach || !c || !c.w) return null;
  const goal = (Math.floor(c.w / 50) + 1) * 50, away = goal - c.w, last = lastResult();
  return (
    <Section className={`coach-mark ${className}`} title={`${plural(away, "win")} from ${goal} at the school he played for`} kicker={`Coach ${lastName(headCoach.name)}`}>
      <Go to="/coach" className="mark-row">
        <div className="mark-top"><b>{recText(c)}</b><span>since {headCoach.since}{last ? `, through ${fmt(last.iso, { month: "long", day: "numeric", year: "numeric" })}` : ""}</span></div>
        <Bar p={(c.w - (goal - 50)) / 50} />
        <div className="mark-ends"><span>{goal - 50}</span><span>{goal}</span></div>
      </Go>
    </Section>
  );
}
