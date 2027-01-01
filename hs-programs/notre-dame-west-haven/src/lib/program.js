// Arithmetic that only this program needs: where the head coach's record stands today.
// The school prints one total, 238-51, through 2024-25 (headCoach.printed). Nobody prints a later
// one. So the page shows the printed total as it is, and ONE sentence adds what has happened since:
// each finished season after it, as seasons.js has it from the conference's final standings, and
// this season's finals from schedule.js. Nothing is typed: enter a result and the sentence moves.
// It says nothing at all when a season in between has no record, so a sum with a hole never shows.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { seasonsInOrder, seasonRecord, recText, asOf } from "./derive";

export function coachSince() {
  const p = headCoach.printed;
  if (!p || !Number.isFinite(p.w) || !Number.isFinite(p.l)) return null;
  const later = seasonsInOrder.filter((s) => s.coach === headCoach.name && s.season > p.through && s.season < site.season);
  if (later.some((s) => !Number.isFinite(s.w) || !Number.isFinite(s.l))) return null;
  const cur = seasonRecord();
  const w = p.w + later.reduce((a, s) => a + s.w, 0) + cur.w, l = p.l + later.reduce((a, s) => a + s.l, 0) + cur.l;
  return { printed: p, later, cur, w, l, day: cur.played ? asOf() : "" };
}

// "Since then: 22-4 in 2025-26 (the conference's final standings) and 5-2 this season. Added to the
// school's figure, that is 265-57 as of December 31, 2026. No source prints that total."
export function coachSinceWords() {
  const c = coachSince();
  if (!c || (!c.later.length && !c.cur.played)) return "";
  const parts = [
    ...c.later.map((s) => `${recText(s)} in ${s.season}, per the Southern Connecticut Conference's final standings`),
    c.cur.played ? `${recText(c.cur)} this season on the schedule here` : "",
  ].filter(Boolean);
  return `Since then: ${parts.join(", and ")}. Added to the school's figure, that makes ${recText(c)}${c.day ? ` as of ${c.day}` : ""}. No source prints that later total.`;
}
