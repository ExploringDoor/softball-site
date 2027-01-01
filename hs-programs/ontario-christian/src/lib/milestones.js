// The milestone bars on the home page. Arithmetic only: the numbers come from players.js
// (published season totals), records.js (the school scoring record) and the schedule.
import { thousand } from "../data/records";
import { players } from "../data/players";
import { headCoach } from "../data/coaches";
import { site } from "../data/site";
import { chaseItems, coachHere, nextMilestone, lastResult, plural, lastName, fmtDay, fmt } from "./derive";
import { playerPages, careerPoints } from "./players";

const LONG = { month: "long", day: "numeric", year: "numeric" };
export function milestones() {
  const out = [];
  // Every bar says what day its number stands for: the day the player's statistics run through,
  // or the day of the latest final on the schedule for a win total.
  const last = lastResult(), finalDay = last ? fmt(last.iso, LONG) : "";
  const throughOf = (name) => { const t = (players.find((x) => x.name === name) || {}).through; return t ? fmtDay(t, LONG) : ""; };
  const dated = (m) => { const who = playerPages().find((p) => m.label === `${p.name} career points`), day = who ? throughOf(who.name) : finalDay; return day && !/Through /.test(m.note || "") ? { ...m, note: `${m.note}. Through ${day}` } : m; };
  // The school career scoring record and whoever on this roster is closest to it.
  const record = [...thousand].filter((t) => !playerPages().some((p) => p.name === t.name)).sort((a, b) => b.points - a.points)[0];
  const chaser = playerPages().map((p) => ({ p, c: careerPoints(p) })).filter((x) => x.c).sort((a, b) => b.c.pts - a.c.pts)[0];
  if (record && chaser && chaser.c.pts < record.points && record.points - chaser.c.pts <= chaser.c.best) {
    out.push({ now: chaser.c.pts, goal: record.points, label: `${chaser.p.name} career points`, href: chaser.p.path,
      note: `${plural(record.points - chaser.c.pts, "point")} from the school record, ${record.points.toLocaleString()} by ${record.name}` });
  }
  // Then what the kit works out: the next 500 or 1,000 for a player, the coach's next round number.
  for (const m of chaseItems()) if (!out.some((x) => x.label === m.label) && m.goal - m.now <= 150) out.push(m);
  const c = headCoach && headCoach.name ? coachHere() : null;
  if (c && c.whole && !out.some((x) => /career wins/.test(x.label))) { const goal = nextMilestone(c.w); out.push({ now: c.w, goal, label: `Coach ${lastName(headCoach.name)} wins at ${site.schoolShort}`, note: `${plural(goal - c.w, "win")} from ${goal}`, href: "/coach" }); }
  return out.slice(0, 4).map(dated);
}
