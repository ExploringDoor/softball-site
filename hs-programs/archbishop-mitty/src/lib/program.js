// Arithmetic that only this program needs. No fact is typed here.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { honors } from "../data/honors";
import { honorWords } from "./players";
import { lastSeason } from "../data/lastSeason";
import { postseason } from "../data/playoffs";
import { finals, outcome, asOf, fmtDay, plural, titlesOf } from "./derive";

const long = { month: "long", day: "numeric", year: "numeric" };

// THE COACH'S WINS. The printed number (headCoach.printed) is the one that may stand in big type, with its day and its
// source. The wins after that day are counted from the two lists of games on this site, so the number behind the sentence
// moves when a result is typed into schedule.js. Wins only.
//   wins, day, by      the printed number, its day in words and who printed it
//   before, now        wins after that day: in last season's list, and this season
//   total, asOf        what they make, and the day of the latest final counted
export function coachCount() {
  const p = headCoach.printed;
  const before = lastSeason.games.filter((g) => g.date > p.through && outcome(g) === "W").length;
  const now = finals().filter((g) => outcome(g) === "W").length;
  const lastDay = lastSeason.games.map((g) => g.date).sort().slice(-1)[0];
  return { wins: p.wins, day: fmtDay(p.through, long), by: p.by, on: fmtDay(p.on, long), url: p.url, place: p.place, before, now, total: p.wins + before + now, asOf: asOf() || fmtDay(lastDay, long) };
}
// "Mitty has won 10 more since: 2 at the end of 2025-26 and 8 this season. That makes 882 by this site's own count, through
// December 22, 2026." It writes itself from the two lists.
export function coachSentence() {
  const c = coachCount(), more = c.before + c.now;
  if (!more) return "";
  const parts = [c.before && `${c.before} at the end of ${lastSeason.season}`, c.now && `${c.now} this season`].filter(Boolean);
  return `Mitty has won ${plural(more, "more game", "more games")} since then${parts.length > 1 ? `, ${parts.join(" and ")}` : ""}. That makes ${c.total.toLocaleString()} by this site's own count, as of ${c.asOf}.`;
}

// Every state final in the order they were played, from playoffs.js.
export const stateFinals = () => postseason.filter((g) => g.comp === "State" && g.final).sort((a, b) => a.year - b.year);

// The section titles in order, and which of them the head coach won as a player or as a coach.
export const sectionTitles = () => titlesOf("section").map((t) => ({ ...t, coached: t.coach === headCoach.name, played: t.date === headCoach.asPlayer.date }));

// HONORS in words, one way everywhere. A kind whose team already says it ("All tournament", "National coach of the year") is
// not named twice, and a league pick does not name the league again.
export const sayHonor = (h) => (h.team && /^(tournament honors|national all star games|(player|coach|team) of the year)$/i.test(h.honor) ? h.team : honorWords(h)).replace(/^League player/, `${site.leagueShort} player`).replace(/^All league/, `All ${site.leagueShort}`);
// The honors of one season from honors.js, one row per person: "All WCAL first team. NorCal player of the year, Cal-Hi Sports."
export function honorsOf(season) {
  const year = Number(String(season).slice(0, 4)) + 1, people = new Map();
  honors.filter((h) => h.year === year).forEach((h) => people.set(h.name, [...(people.get(h.name) || []), [sayHonor(h), h.by !== site.league && h.by].filter(Boolean).join(", ")]));
  return [...people].map(([who, list]) => ({ who, what: list.join(". ") }));
}
