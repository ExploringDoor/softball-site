// Arithmetic that only this program needs: the head coach's record as it stands after the latest
// final. No fact is typed here.
//
// No source prints today's number. The last printed total is headCoach.printed in coaches.js
// (839-280 entering 2025-26, Towne Post, Nov. 20, 2025). This file adds every finished season since
// (seasons.js) and this season's finals (schedule.js), so the sentence moves by itself when a
// result is entered. The sum is only ever shown as a plain sentence that says it was added up here.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { seasonsInOrder, seasonRecord, recText, lastResult, fmt, fmtDay, plural } from "./derive";

const long = { month: "long", day: "numeric", year: "numeric" };

export function coachCount() {
  const p = headCoach.printed;
  if (!p) return null;
  const later = seasonsInOrder.filter((s) => s.coach === headCoach.name && s.season > p.through);
  if (later.some((s) => !Number.isFinite(s.w) || !Number.isFinite(s.l))) return null; // a hole: say nothing
  const cur = seasonRecord(), last = lastResult();
  const w = p.w + later.reduce((a, s) => a + s.w, 0) + cur.w, l = p.l + later.reduce((a, s) => a + s.l, 0) + cur.l;
  const rec = headCoach.stateRecord, gap = rec ? rec.w - w : null;
  return {
    printed: p, later, cur, w, l, last, gap,
    asOf: last ? fmt(last.iso, long) : "",
    // "Entering the 2025-26 season, per Towne Post, November 20, 2025"
    printedLabel: `${p.at.charAt(0).toUpperCase()}${p.at.slice(1)}, per ${p.by}, ${fmtDay(p.date, long)}`,
    // "Since then: 24-8 in 2025-26 and 9-2 this season. That makes 872-290 as of December 22, 2026, added up here ..."
    sentence: `Since then: ${[...later.map((s) => `${recText(s)} in ${s.season}`), cur.played ? `${recText(cur)} so far in ${site.season}` : ""].filter(Boolean).join(" and ")}. That makes ${recText({ w, l })}${last ? ` as of ${fmt(last.iso, long)}` : ""}, added up on this site from those results. No source has printed that total yet, and it moves with every final on the schedule.`,
    // One plain line about the state record, only with its source and the date of each count.
    recordLine: rec ? `The most wins by a Kentucky girls basketball coach is ${rec.w} by ${rec.name}, per ${rec.by}. ${rec.final}.${!last ? "" : gap > 0 ? ` By the count added up above, that is ${plural(gap, "win")} away as of ${fmt(last.iso, long)}.` : gap === 0 ? ` The count added up above is level with it as of ${fmt(last.iso, long)}.` : ` The count added up above is ${plural(-gap, "win")} past it as of ${fmt(last.iso, long)}.`}` : "",
  };
}
