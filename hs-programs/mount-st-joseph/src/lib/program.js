// Arithmetic that only this program needs: the head coach's wins as they stand after the latest
// final, and every Baltimore Catholic League regular season game since 1971-72. No fact is typed here.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { seasons, seasonDetail } from "../data/seasons";
import { lastSeason } from "../data/lastSeason";
import { finals, outcome, lastResult, coachRecord, dayOf, nextMilestone, recText, fmtDay, plural } from "./derive";

// The coach's career wins, game by game through this season.
//   rec      career record after the latest final     last     that final (null before the first one)
//   goal     the next round number                    reached  round numbers passed this season, each with its game
export function coachWins() {
  const base = headCoach.careerBase, rec = coachRecord(), reached = [];
  let w = base.w;
  for (const g of finals()) {
    if (outcome(g) !== "W") continue;
    w += 1;
    if (w % 100 === 0) reached.push({ n: w, game: g });
  }
  return { rec, last: lastResult(), goal: nextMilestone(rec.w), reached, startOfSeason: base };
}

// In words, how today's career record follows from the last total a source prints (headCoach.printed):
// "The Baltimore Catholic League's last printed total is 896-287, through December 23, 2026. The 2 wins and
// 1 loss on the schedule since then make it 898-288." It writes itself from the schedule, and says nothing
// when the two counts do not agree, so a sentence that does not add up can never show.
export function howCounted() {
  const p = headCoach.printed, rec = coachRecord();
  if (!p || !rec || !Number.isFinite(rec.l)) return "";
  const since = finals().filter((g) => dayOf(g.iso) > p.through);
  const w = since.filter((g) => outcome(g) === "W").length, l = since.filter((g) => outcome(g) === "L").length;
  if (since.length !== w + l || p.w + w !== rec.w || p.l + l !== rec.l) return "";
  const by = p.by.charAt(0).toUpperCase() + p.by.slice(1), day = fmtDay(p.through, { month: "long", day: "numeric", year: "numeric" });
  if (!since.length) return `${recText(p)} through ${day} is the latest total ${p.by} has printed.`;
  const parts = [w && plural(w, "win"), l && plural(l, "loss", "losses")].filter(Boolean).join(" and ");
  return `${by}'s last printed total is ${recText(p)}, through ${day}. The ${parts} on the schedule since then make${w + l === 1 ? "s" : ""} it ${recText(rec)}.`;
}

// Every league game: the rows tagged with the league's short name in seasons.js and lastSeason.js,
// and this season's league finals from schedule.js. Newest first.
const coachOf = Object.fromEntries(seasons.map((s) => [s.season, s.coach]));
const tagged = (season, games) => (games || []).filter((g) => g.tag === site.leagueShort).map((g) => ({ ...g, season, coach: coachOf[season] || "" }));
export const leagueGames = () => [
  ...finals().filter((g) => g.conf).map((g) => ({ date: dayOf(g.iso), opp: g.opp, site: g.site, us: g.result.us, them: g.result.them, ot: g.result.ot, season: site.season, coach: headCoach.name })),
  ...tagged(lastSeason.season, lastSeason.games),
  ...Object.entries(seasonDetail).flatMap(([season, d]) => tagged(season, d.games)),
].sort((a, b) => b.date.localeCompare(a.date));
// Won and lost against each league opponent, most games first.
export const leagueSeries = (games = leagueGames()) => {
  const by = new Map();
  for (const g of games) {
    const r = by.get(g.opp) || { opp: g.opp, w: 0, l: 0, first: g.season, last: g.season };
    if (g.us > g.them) r.w += 1; else r.l += 1;
    if (g.season < r.first) r.first = g.season;
    if (g.season > r.last) r.last = g.season;
    by.set(g.opp, r);
  }
  return [...by.values()].sort((a, b) => b.w + b.l - (a.w + a.l));
};
