// Arithmetic that only this program needs: where the head coach's record stands after the latest final.
// No fact is typed here. The big number on the site is the total a source prints (headCoach.printed in
// coaches.js). What came after it is counted from the finals on schedule.js and said in one plain sentence.
import { headCoach } from "../data/coaches";
import { finals, outcome, seasonRecord, lastResult, dayOf, recText, fmt, fmtDay, plural } from "./derive";
import { allGames, counts, gameTime, unposted } from "./games";

const long = { month: "long", day: "numeric", year: "numeric" };
const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

// printed   the last total a source prints, with the day it stands at
// since     this season's finals played after that day
// now       printed plus those finals
// agrees    the school's total at the start of the season plus this season's record gives the same
//           number. Only then is anything said about today: a sentence that does not add up never shows.
//           A game before the latest final that nobody posted also keeps it quiet
export function coachCount() {
  const p = headCoach.printed, start = headCoach.seasonStart, cur = seasonRecord();
  const since = finals().filter((g) => dayOf(g.iso) > p.through);
  const w = since.filter((g) => outcome(g) === "W").length, l = since.filter((g) => outcome(g) === "L").length;
  const now = { w: p.w + w, l: p.l + l };
  const last = lastResult(), gap = !!last && allGames.some((g) => counts(g) && gameTime(g) < gameTime(last) && unposted(g));
  const agrees = !gap && since.length === w + l && !!start && start.w + cur.w === now.w && start.l + cur.l === now.l;
  return { printed: p, printedDay: fmtDay(p.through, long), since, w, l, now, agrees, last };
}

// "Since then, through December 30, 2026, the Bengals have won all 4 games they have played (A, B, C and D). That makes it 1,279-336."
// The day comes first, so the line stays true on a night when a game is over and its score is not entered yet.
export function sinceSentence() {
  const c = coachCount();
  if (!c.agrees) return "";
  if (!c.since.length) return "";
  const day = fmt(c.last.iso, long), names = c.since.length <= 6 ? ` (${list(c.since.map((g) => `${outcome(g) === "W" ? "" : "a loss to "}${g.opp}`))})` : "";
  const what = c.l === 0 ? `won ${c.w === 1 ? "the one game" : `all ${c.w} games`} they have played` : c.w === 0 ? `lost ${c.l === 1 ? "the one game" : `all ${c.l} games`} they have played` : `gone ${c.w}-${c.l} in ${plural(c.since.length, "game")}`;
  return `Since then, through ${day}, the Bengals have ${what}${names}. That makes it ${recText(c.now)}.`;
}

// Where today's count stands against the next total above it on the all time list: one small sentence,
// with its day, and nothing once the printed list is out of date.
export function listSentence() {
  const c = coachCount(), rows = (headCoach.allTime || {}).rows || [];
  if (!c.agrees || !c.last) return "";
  const above = rows.filter((r) => !r.us && Number.isFinite(r.wins) && r.wins > c.printed.w).sort((a, b) => a.wins - b.wins)[0];
  if (!above || c.now.w >= above.wins) return "";
  return `By subtraction, ${c.now.w.toLocaleString()} wins as of ${fmt(c.last.iso, long)} is ${above.wins - c.now.w} short of ${above.wins.toLocaleString()}.`;
}
