// Arithmetic over the game lists that only this site needs: every game on record in one list,
// and the record since the first season with a full list of scores. No program fact is typed here.
import { site } from "../data/site";
import { seasonDetail, seasons } from "../data/seasons";
import { lastSeason } from "../data/lastSeason";
import { finals, dayOf, outcome, seasonRecord, lastResult, fmtDay } from "./derive";

export const FULL_FROM = "2005-06"; // the first season whose every score is known

// The day every running count on the site stands at: the latest final on the schedule.
// asOf() is "Dec 28, 2026", asOf(true) is "December 28, 2026". "" before the first final.
export const asOf = (long = false) => { const g = lastResult(); return g ? fmtDay(dayOf(g.iso), { month: long ? "long" : "short", day: "numeric", year: "numeric" }) : ""; };

// This season's finals in the shape of a season row.
const thisSeason = () => finals().map((g) => ({
  season: site.season, date: dayOf(g.iso), opp: g.opp, site: g.site, ...g.result,
  tag: g.conf ? site.leagueShort : g.event || "", conf: !!g.conf,
}));
// Every game on the site, newest first.
export const everyGame = () => [
  ...thisSeason(),
  ...[lastSeason, ...Object.entries(seasonDetail).map(([season, d]) => ({ season, ...d }))]
    .flatMap((d) => (d.games || []).map((g) => ({ ...g, season: d.season, conf: g.tag === site.leagueShort }))),
].sort((a, b) => String(b.date).localeCompare(String(a.date)));

const add = (a, g) => { const o = outcome(g); return { w: a.w + (o === "W"), l: a.l + (o === "L") }; };
// Record and conference record from FULL_FROM through the latest final.
export const sinceFull = () => {
  const list = everyGame().filter((g) => g.season >= FULL_FROM);
  return { all: list.reduce(add, { w: 0, l: 0 }), conf: list.filter((g) => g.conf).reduce(add, { w: 0, l: 0 }), games: list.length, from: FULL_FROM };
};
// The season rows that have a game list, with this season on top.
export const seasonsOnFile = () => {
  const cur = seasonRecord();
  return [
    ...(cur.played ? [{ season: site.season, w: cur.w, l: cur.l, finish: "In progress" }] : []),
    ...seasons.filter((s) => s.season === lastSeason.season || seasonDetail[s.season]).sort((a, b) => b.season.localeCompare(a.season)),
  ];
};
