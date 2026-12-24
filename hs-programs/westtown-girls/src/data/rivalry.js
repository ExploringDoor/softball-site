// HEAD TO HEAD, 2019-20 to today.
// No source prints an all time record against anyone, so nothing is typed here.
// Every number is counted from the game by game lists on this site: the six
// seasons in seasons.js, last season, and this season's finals. That covers
// every game of the Fran Burbidge years and nothing before them.
import { seasonDetail } from "./seasons.js";
import { lastSeason } from "./lastSeason.js";
import { games as thisSeason } from "./schedule.js";

export const seriesSince = "2019-20";
export const seriesNote = "Counted from the game by game pages on this site, 2019-20 to the latest final. Earlier meetings are not included because no complete list of them was found.";

const all = [];
for (const [season, d] of Object.entries(seasonDetail)) for (const g of d.games) all.push({ ...g, season });
for (const g of lastSeason.games) all.push({ ...g, season: lastSeason.season });
for (const g of thisSeason) if (g.result) all.push({ date: g.iso.slice(0, 10), opp: g.opp, site: g.site, us: g.result.us, them: g.result.them });

const by = {};
for (const g of all) {
  if (/not listed/i.test(g.opp)) continue;
  const s = (by[g.opp] = by[g.opp] || { opp: g.opp, w: 0, l: 0, first: 9999, games: [] });
  g.us > g.them ? s.w++ : s.l++;
  s.first = Math.min(s.first, Number(g.date.slice(0, 4)));
  s.games.push(g);
}
const meetings = (opp, n) => [...by[opp].games].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n).map((g) => ({ date: g.date, us: g.us, them: g.them, site: g.site || "", tag: g.tag || "" }));

// The rivals on top: named as such by a source (Friends' Central, George School)
// or the opponent in the first two state finals (Penn Charter).
const RIVALS = {
  "Friends' Central": { name: "The league final, four years running", note: "The Inquirer calls Friends' Central Westtown's archrival. The two met in the league final in 2023, 2024, 2025 and 2026 and in the state final in 2024, 2025 and 2026." },
  "Penn Charter": { name: "The first two state finals", note: "Westtown's first state title was a 51-50 win over Penn Charter in 2022. The second, a year later, was 74-54." },
  "George School": { name: "The all school rival", note: "Westtown and George School play for the Patterson Cup across every sport." },
};

export const series = Object.values(by)
  .map((s) => ({ opp: s.opp, w: s.w, l: s.l, first: s.first, ...(RIVALS[s.opp] ? { rival: true, ...RIVALS[s.opp], meetings: meetings(s.opp, 8) } : {}) }))
  .sort((a, b) => (b.rival ? 1 : 0) - (a.rival ? 1 : 0) || b.w + b.l - (a.w + a.l));
