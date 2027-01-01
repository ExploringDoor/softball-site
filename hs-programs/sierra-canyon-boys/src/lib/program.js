// Arithmetic that only this program needs: the head coach's win count as it follows from the last
// total a source printed, and the run of wins the schedule shows. No fact is typed here: the printed
// numbers are in data/coaches.js, the seasons in data/seasons.js and the results in data/schedule.js.
import { headCoach } from "../data/coaches";
import { seasonsInOrder, finals, outcome, lastResult, seasonRecord } from "./derive";

// The coach's career wins.
//   printed   the last total a source prints: { w, through, season, by, on }
//   later     the finished seasons after it, each with its wins
//   now       printed + later + this season's wins on the schedule
//   last      the latest final (the day the count stands at)
//   reached   round hundreds passed this season, each with the game that did it
export function coachCount() {
  const printed = headCoach.printedWins;
  const later = seasonsInOrder.filter((s) => s.coach === headCoach.name && s.season > printed.season && Number.isFinite(s.w));
  const before = printed.w + later.reduce((a, s) => a + s.w, 0), cur = seasonRecord(), reached = [];
  let w = before;
  for (const g of finals()) {
    if (outcome(g) !== "W") continue;
    w += 1;
    if (w % 100 === 0) reached.push({ n: w, game: g });
  }
  return { printed, later, before, cur, now: w, last: lastResult(), reached, goal: (Math.floor(w / 100) + 1) * 100 };
}

// The coach's record at this school, the same way: the printed record, the finished seasons after it, this season.
export function coachHereCount() {
  const printed = headCoach.printedHere;
  const later = seasonsInOrder.filter((s) => s.coach === headCoach.name && s.season > printed.season && Number.isFinite(s.w));
  const cur = seasonRecord();
  return { printed, later, cur, w: printed.w + later.reduce((a, s) => a + s.w, 0) + cur.w, l: printed.l + later.reduce((a, s) => a + s.l, 0) + cur.l, last: lastResult() };
}

// Wins in a row right now: this season's run, and the run that ended last season when this season has no loss yet.
//   carried   the streak a source prints for the end of last season (headCoach.streakBase), or 0
export function winRun() {
  let run = 0, lost = false;
  for (const g of finals()) { const o = outcome(g); if (o === "W") run += 1; else { run = 0; lost = true; } }
  const carried = !lost && headCoach.streakBase ? headCoach.streakBase.n : 0;
  return { run, carried, total: run + carried, unbeaten: !lost, last: lastResult() };
}
