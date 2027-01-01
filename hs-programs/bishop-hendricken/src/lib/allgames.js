// Every game on file in one list: the full game lists (2014-15 on), the postseason games of the
// older seasons (1965 on) and this season's finals. Only arithmetic, no program fact.
import { site } from "../data/site";
import { seasons, seasonDetail } from "../data/seasons";
import { lastSeason } from "../data/lastSeason";
import { postseason } from "../data/playoffs";
import { finals, outcome } from "./games";
import { dayOf } from "./format";

const listed = { ...seasonDetail, ...(lastSeason && lastSeason.season ? { [lastSeason.season]: lastSeason } : {}) };
// "State semifinal", "Division I playoff final".
export const roundName = (g) => `${g.comp === "State tournament" ? "State" : g.comp === "Division I playoffs" ? "Division I playoff" : "State seeding"} ${g.comp === "Seeding tiebreaker" ? "tiebreaker" : String(g.round || "").toLowerCase()}`.trim();
// The postseason games of one season, first round first (playoffs.js lists the last game first).
export const postOf = (season) => postseason.filter((g) => g.season === season).reverse().map((g, i) => ({ ...g, key: `${season}-p${i}`, season, tag: roundName(g), post: true }));
// Does a season have its whole game list, or only its postseason games?
export const hasList = (season) => !!(listed[season] && (listed[season].games || []).length);
export const gamesOf = (season) => (hasList(season) ? listed[season].games.map((g, i) => ({ ...g, season, key: `${season}-${i}` })) : postOf(season));

const thisSeason = () => finals().map((g, i) => ({ season: site.season, key: `now-${i}`, date: dayOf(g.iso), opp: g.opp, site: g.site, us: g.result.us, them: g.result.them, ot: g.result.ot, tag: g.conf ? site.leagueShort : g.type === "tournament" ? "Tournament" : "" }));
// Newest first. A game without a date keeps its place in its season.
export const everyGame = () => {
  const old = [...seasons].reverse().flatMap((s) => [...gamesOf(s.season)].reverse());
  return [...thisSeason().reverse(), ...old];
};
export const fullFrom = () => Object.keys(listed).filter(hasList).sort()[0] || "";
export const tally = (list) => list.reduce((a, g) => { const o = outcome(g); return { w: a.w + (o === "W"), l: a.l + (o === "L") }; }, { w: 0, l: 0 });
