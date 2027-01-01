// One small labelled line: the run of wins, counted here from the schedule and from the streak MaxPreps prints
// for the end of last season. It is not printed anywhere as one number, so it is never more than this line.
import { headCoach } from "../data/coaches";
import { fmt, plural } from "../lib/derive";
import { winRun } from "../lib/program";

export default function RunLine() {
  const r = winRun(), b = headCoach.streakBase;
  if (!r.last || r.total < 5) return null;
  const day = fmt(r.last.iso, { month: "long", day: "numeric", year: "numeric" });
  return (
    <div className="section run-line paper"><div className="wrap">
      <p className="src">
        {r.carried
          ? `Counted here, not printed by any source: ${r.total} wins in a row as of ${day}. That is the ${b.n} straight that ended ${b.season}, as ${b.by} prints that streak, and all ${r.run} this season.`
          : `Counted here from the schedule: ${plural(r.run, "win")} in a row as of ${day}.`}
      </p>
    </div></div>
  );
}
