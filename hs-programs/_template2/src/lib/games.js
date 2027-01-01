// Games: who won, how a score reads, the next game, this season's record. Works on
// a row from any list (schedule, last season, playoffs, head to head), including a
// tie, overtime, a win with no published score and a past game nobody posted.
import { site } from "../data/site";
import { games as rawGames, opponents } from "../data/schedule";
import { plural, dayOf, fmt } from "./format";

const HOUR = 3600000;
const known = Number.isFinite;

// schedule.js keeps the score under result. Every other list has it on the row.
const scoreOf = (g) => (g && (g.iso ? g.result : g)) || {};

// "W", "L", "T", or "" when there is no result yet.
export const outcome = (g) => {
  const s = scoreOf(g);
  if (known(s.us) && known(s.them)) return s.us > s.them ? "W" : s.us < s.them ? "L" : "T";
  return s.won === true ? "W" : s.won === false ? "L" : "";
};
export const isFinal = (g) => outcome(g) !== "";
export const hasScore = (g) => { const s = scoreOf(g); return known(s.us) && known(s.them); };
// "61-55", "59-51 (OT)", or "" when the score is not known.
export const scoreText = (g) => {
  const s = scoreOf(g);
  return hasScore(g) ? `${s.us}-${s.them}${s.ot ? (s.ot > 1 ? ` (${s.ot}OT)` : " (OT)") : ""}` : "";
};

// "24-5", "24-5-1" with a tie, "542 wins" when nobody has printed the losses.
export const recText = ({ w, l, t }) => (known(l) ? `${w.toLocaleString()}-${l.toLocaleString()}${t ? `-${t}` : ""}` : plural(w || 0, "win"));
export const recordOf = (games) => games.reduce((a, g) => {
  const o = outcome(g);
  return { w: a.w + (o === "W"), l: a.l + (o === "L"), t: a.t + (o === "T") };
}, { w: 0, l: 0, t: 0 });

// A game whose site no source gives says nothing about it: "vs", and neither home nor away.
export const where = (g) => ({ H: "Home", A: "Away", N: "Neutral" }[g.site] || "");
export const onRoad = (g) => g.site === "A" || g.site === "N";
export const versus = (g) => (g.site === "A" ? "at" : "vs");
export const placeOf = (g) => (g.site === "H" ? site.gym || "Home" : g.place || { A: "Away", N: "Neutral floor" }[g.site] || "");
// A real place, for a calendar entry: the home gym with its address, or the place a source gives.
// "Away" and "Neutral floor" are not places, so a game without one has none.
export const venueOf = (g) => (g.site === "H" ? [site.gym, site.address].filter(Boolean).join(", ") : g.place || "");
export const oppInfo = (name) => opponents[name] || {};

// ─── This season ─────────────────────────────────────────────
export const gameTime = (g) => new Date(g.iso).getTime();
export const allGames = [...rawGames].filter((g) => g && g.iso && known(gameTime(g))).sort((a, b) => gameTime(a) - gameTime(b));
export const counts = (g) => g.type !== "scrimmage";
export const finals = () => allGames.filter((g) => isFinal(g) && counts(g));

// A game stays "next" for two hours after tip, and to the end of its day at the school when
// the time is not set. After that it reads "Result not posted", counts nowhere, and the next
// game line moves on to the game after it.
const over = (g, now) => (g.tbd ? dayOf(g.iso) < dayOf(now) : gameTime(g) + 2 * HOUR < now);
// The game is over and nobody has entered a result. It says so and stays out of the record.
export const unposted = (g, now = Date.now()) => !isFinal(g) && !g.off && over(g, now);
export const upcomingGames = (n = Infinity, now = Date.now()) => allGames.filter((g) => !isFinal(g) && !g.off && !over(g, now)).slice(0, n);
export const nextGame = (now = Date.now()) => upcomingGames(1, now)[0] || null;
export const lastResult = () => finals().slice(-1)[0] || null;
// The day of the latest final, "December 30, 2026", or "" before the first one. Every number
// that counts this season's finals (career wins, a win total, a milestone bar) prints it, so a
// reader always knows how far the count goes. asOf("short") is "Dec 30, 2026".
export const asOf = (how) => { const g = lastResult(); return g ? fmt(g.iso, { month: how === "short" ? "short" : "long", day: "numeric", year: "numeric" }) : ""; };
// What a first screen may call lastResult(). "Last game" is only true while no later game has
// been played without a result: then it is "Last result". Use this, never the words themselves.
export const lastLabel = (now = Date.now()) => { const g = lastResult(); return g && allGames.some((x) => counts(x) && gameTime(x) > gameTime(g) && unposted(x, now)) ? "Last result" : "Last game"; };
// The season is over: every game that counts has a result and spring is here. Before that an
// empty calendar only means the playoffs, or a score, have not been entered yet.
export const seasonDone = (now = Date.now()) => {
  const all = allGames.filter((g) => counts(g) && !g.off);
  return all.length > 0 && all.every(isFinal) && dayOf(now) >= `${Number(String(site.season).slice(0, 4)) + 1}-04-01`;
};

// split: every final has a site, so home and away add up to the record and may be shown.
export function seasonRecord() {
  const zero = () => ({ w: 0, l: 0, t: 0 });
  const r = { ...zero(), conf: zero(), home: zero(), away: zero(), split: true, pf: 0, pa: 0, scored: 0, played: 0, streak: "" };
  let run = 0, kind = "";
  for (const g of finals()) {
    const o = outcome(g), k = o.toLowerCase();
    r.played++; r[k]++;
    if (g.conf) r.conf[k]++;
    if (g.site === "H") r.home[k]++; else if (onRoad(g)) r.away[k]++; else r.split = false;
    if (hasScore(g)) { r.scored++; r.pf += g.result.us; r.pa += g.result.them; }
    run = o === kind ? run + 1 : 1; kind = o;
  }
  r.streak = kind ? `${kind}${run}` : "";
  return r;
}
