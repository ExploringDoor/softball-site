// Everything the pages work out from the data files: all time records, counts,
// milestone bars, the pages that are switched on. Only arithmetic: no program
// fact is written here. format.js and games.js come along, so a page needs one import.
import { site, flags, ticker as tickerOverride, countUp as countUpOverride, chase as chaseOverride } from "../data/site";
import { seasons, seasonDetail, programBase } from "../data/seasons";
import { lastSeason } from "../data/lastSeason";
import { titles, levels } from "../data/titles";
import { headCoach, coachHistory } from "../data/coaches";
import { college, pros } from "../data/alumni";
import { moments } from "../data/moments";
import { series } from "../data/rivalry";
import { jerseys } from "../data/jerseys";
import { rosters } from "../data/rosters";
import { postseason } from "../data/playoffs";
import { honors } from "../data/honors";
import { thousand } from "../data/records";
import { standings } from "../data/standings";
import { plural, lastName, slug, fmt, fmtDay, dayOf } from "./format";
import { seasonRecord, lastResult } from "./games";
import { playerPages, playerBySlug, careerPoints } from "./players";
import { lastSeasonId } from "../routes";

export * from "./format";
export * from "./games";

// ─── History ─────────────────────────────────────────────────
// Two records added up. Losses nobody has printed (l: null) stay unknown in the sum.
const add = (a, b) => ({ w: a.w + (b.w || 0), l: Number.isFinite(a.l) && Number.isFinite(b.l) ? a.l + b.l : null, t: (a.t || 0) + (b.t || 0) });
const zero = { w: 0, l: 0, t: 0 };
const startYear = (season) => Number(String(season).slice(0, 4));
const spell = (start) => `${start}-${String((start + 1) % 100).padStart(2, "0")}`; // 2025 is "2025-26"

// This season is counted from schedule.js and nowhere else. A row for it in seasons.js would
// be a second, older answer, so it is dropped here and no page ever sees it.
export const seasonsInOrder = seasons.filter((s) => s && s.season && s.season !== site.season).sort((a, b) => String(a.season).localeCompare(String(b.season)));
export const knownSeasons = seasonsInOrder.filter((s) => Number.isFinite(s.w) && Number.isFinite(s.l));
export const seasonRow = (season) => seasonsInOrder.find((s) => s.season === season) || null;
// How many seasons the site lists: the rows, and this season once a game is played.
export const seasonsListed = () => seasonsInOrder.length + (seasonRecord().played ? 1 : 0);

// All time record. With programBase: the printed total through the named season plus every
// known season after it. Without: every season with a known record. Both add this season's finals.
//   missing             the seasons between the first one counted and this one that have no record
//   whole               nothing is missing: the total is the program's own
//   label, recordLabel  what the total may be called: "All time wins" only when it is whole,
//                       else "Wins since 1964" or, with a hole in it, "Wins in known seasons"
//   when                the same behind a number: "1,024-555 since 1964"
//   note                what was counted, in words
export function programRecord() {
  const base = programBase && Number.isFinite(programBase.w) && Number.isFinite(programBase.l) ? programBase : null;
  // site.countFrom: the first season of an unbroken run of records. Older, scattered records stay in the table and out of the total.
  const rows = base ? knownSeasons.filter((s) => s.season > base.through) : knownSeasons.filter((s) => !site.countFrom || s.season >= site.countFrom);
  if (!base && !rows.length) return { ...zero, whole: false, from: null, missing: [], when: "", label: "Wins", recordLabel: "Record", note: "" };
  const total = add(rows.reduce(add, base ? add(zero, base) : zero), base && base.through >= site.season ? zero : seasonRecord());
  const from = base ? null : startYear(rows[0].season), have = new Set(rows.map((s) => s.season)), missing = [];
  for (let y = base ? startYear(base.through) + 1 : from; y < startYear(site.season); y++) if (!have.has(spell(y))) missing.push(spell(y));
  const gaps = missing.length > 0, whole = !gaps && (!!base || rows[0].season === site.firstSeason);
  const when = whole ? "all time" : gaps ? "in known seasons" : `since ${from}`;
  const say = (word) => (whole ? `All time ${word.toLowerCase()}` : `${word} ${when}`);
  return {
    ...total, whole, from, missing, when, label: say("Wins"), recordLabel: say("Record"),
    note: base
      ? `${base.w.toLocaleString()}-${base.l.toLocaleString()}${base.t ? `-${base.t}` : ""} through ${base.through}${base.source ? ` (${base.source})` : ""}, plus ${gaps ? "the seasons since then with a known record" : "every season since"}.`
      : whole ? "" : site.countFrom && !gaps ? `Counted from ${site.countFrom}, where the game by game record begins. Earlier records are in the season table.` : `Counted from the ${plural(rows.length, "season")} with a known record.`,
  };
}

// Head coach career record: the printed total (careerBase), every later season here,
// and this season's finals. A later season without a record would leave a hole in the
// total, so then there is none.
export function coachRecord() {
  const b = headCoach && headCoach.careerBase;
  if (!b || !Number.isFinite(b.w)) return null;
  const later = seasonsInOrder.filter((s) => s.coach === headCoach.name && s.season > b.through && s.season < site.season);
  if (later.some((s) => !Number.isFinite(s.w))) return null;
  return add(later.reduce(add, add(zero, b)), b.through >= site.season ? zero : seasonRecord());
}
// The head coach's record at this program with this season on top: from the row marked
// current in coachHistory, else added up from seasons.js.
//   whole    false when a season here has no known record: then it is only the known ones
//   known    how many seasons are counted      seasons  how many the coach has had here
export function coachHere() {
  const rows = seasonsInOrder.filter((s) => s.coach === headCoach.name), known = rows.filter((s) => Number.isFinite(s.w));
  const typed = coachHistory.find((h) => h.current && h.name === headCoach.name && Number.isFinite(h.w));
  const cur = seasonRecord(), on = cur.played > 0 ? 1 : 0;
  const before = startYear(site.season) - (startYear(headCoach.since) || NaN); // seasons before this one
  return {
    ...add(typed ? add(zero, typed) : known.reduce(add, zero), cur),
    whole: !!typed || known.length >= (Number.isFinite(before) ? before : rows.length),
    known: known.length + on, seasons: Number.isFinite(before) ? before + 1 : rows.length + on,
  };
}

// Every head coach, oldest first. The one marked current gets this season on top.
export const headCoaches = () => coachHistory.map((h) => (h.current && Number.isFinite(h.w) ? { ...h, ...add(add(zero, h), seasonRecord()) } : h));

// ─── Titles ──────────────────────────────────────────────────
// Every title with its season and a key of its own. Two titles of one level in one year are
// two titles: the second is "2019-league-2". The key is also its place on the page,
// /championships#2019-league. A title won before New Year keeps the year it was won.
export const allTitles = titles.filter((t) => t && t.year).map((t, i, all) => {
  const key = `${t.year}-${t.level}`, nth = all.slice(0, i + 1).filter((x) => x.year === t.year && x.level === t.level).length;
  return { ...t, season: t.season || spell(t.year - 1), key: slug(nth > 1 ? `${key}-${nth}` : key) };
});
const byDate = (a, b) => String(a.season).localeCompare(String(b.season)) || a.year - b.year;
// 0 for the biggest kind of title the program has won, 1 for the next, and so on.
const won = levels.filter((l) => allTitles.some((t) => t.level === l.key));
export const levelRank = (t) => { const i = won.findIndex((l) => l.key === t.level); return i < 0 ? won.length : i; };
export const titlesOf = (key) => allTitles.filter((t) => t.level === key).sort(byDate);
export const titleCounts = () => levels.map((lv) => ({ ...lv, n: titlesOf(lv.key).length })).filter((lv) => lv.n > 0);
export const levelOf = (key) => levels.find((lv) => lv.key === key) || { key, label: key, short: key, plural: key, one: key };
// "2 state championships, 7 district titles". A number never ends up alone at the end of a line.
export const titleWords = () => titleCounts().map((c) => plural(c.n, c.one, c.plural).replace(" ", "\u00a0")).join(", ");
// The same as a heading: with four or more kinds of title only the count, "36 championships".
export const titleHeading = () => (titleCounts().length > 3 ? plural(allTitles.length, "championship") : titleWords());
// Newest first, the biggest title of a year first.
export const titlesNewest = () => [...allTitles].sort((a, b) => byDate(b, a) || levelRank(a) - levelRank(b));

// ─── Seasons with a page ─────────────────────────────────────
// The first season, only when a source gives it (site.firstSeason).
export const firstYear = () => (site.firstSeason ? startYear(site.firstSeason) : null);

// Season pages: last season plus any older season with game by game detail.
export const detailFor = (season) => {
  if (lastSeason && lastSeason.season === season) return lastSeason;
  return seasonDetail[season] ? { season, ...seasonDetail[season] } : null;
};
export const hasGames = (season) => { const d = detailFor(season); return !!(d && d.games && d.games.length); };
export const seasonsWithGames = () => [...new Set([lastSeason && lastSeason.season, ...Object.keys(seasonDetail)].filter(Boolean))].filter(hasGames).sort().reverse();

// ─── Home page numbers ───────────────────────────────────────
const upper = (s) => String(s).toUpperCase();
export function tickerItems() {
  if (tickerOverride && tickerOverride.length) return tickerOverride;
  const out = titleCounts().map((lv) => upper(plural(lv.n, lv.one, lv.plural)));
  const p = programRecord();
  if (p.w >= 100 && !p.missing.length) out.push(upper(`${p.w.toLocaleString()} ${p.label}`)); // a total with holes is not the program's
  if (firstYear()) out.push(`PLAYING SINCE ${firstYear()}`);
  if (site.footWord) out.push(upper(site.footWord));
  const latest = titlesNewest()[0];
  if (latest) out.push(upper(`${latest.year} ${levelOf(latest.level).label}`));
  return out;
}
// Wins, people and seasons. The titles are left to the banner wall and the ticker, so a
// home page never says "7 district titles" three times.
export function countUpItems() {
  if (countUpOverride && countUpOverride.length) return countUpOverride.slice(0, 5);
  const out = [], p = programRecord(), c = coachRecord(), next = college.length + pros.length;
  if (p.w && !p.missing.length) out.push({ n: p.w, label: p.label });
  if (c) out.push({ n: c.w, label: `Coach ${lastName(headCoach.name)} wins` });
  if (next) out.push({ n: next, label: "College and pro players" });
  if (thousand.length > 1) out.push({ n: thousand.length, label: "1,000 point scorers" });
  if (firstYear()) out.push({ n: startYear(site.season) - firstYear() + 1, label: `Seasons since ${firstYear()}` });
  return out.slice(0, 5);
}
// Marks in reach: players first, then the coach, then the program. A player's next 500 shows
// when it is no farther away than his best season, a win total when it is within REACH wins.
const REACH = 30; // about one season
export const nextMilestone = (n) => { const step = n >= 300 ? 100 : n >= 100 ? 50 : 25; return (Math.floor(n / step) + 1) * step; };
export function chaseItems() {
  if (chaseOverride && chaseOverride.length) return chaseOverride;
  // Every bar says which day it was counted on: the day of the latest final on the schedule.
  const last = lastResult(), asOf = last ? `, as of ${fmtDay(dayOf(last.iso))}` : "";
  const bar = (now, goal, word, label, href) => ({ now, goal, label, note: `${plural(goal - now, word)} from ${goal.toLocaleString()}${asOf}`, href });
  const people = playerPages().map((p) => {
    const c = careerPoints(p), goal = c && Math.max(1000, (Math.floor(c.pts / 500) + 1) * 500);
    return c && goal - c.pts <= c.best ? bar(c.pts, goal, "point", `${p.name} career points`, p.path) : null;
  }).filter(Boolean).sort((a, b) => a.goal - a.now - (b.goal - b.now));
  const c = coachRecord(), p = programRecord(), wins = [];
  if (c) wins.push(bar(c.w, nextMilestone(c.w), "win", `Coach ${lastName(headCoach.name)} career wins`, "/coach"));
  if (p.whole) wins.push(bar(p.w, nextMilestone(p.w), "win", p.label, "/seasons"));
  return [...people, ...wins.filter((x) => x.goal - x.now <= REACH)].slice(0, 5);
}

const dateKey = (m) => m.month * 100 + m.day;
export const hasDay = (m) => !!m && m.month >= 1 && m.month <= 12 && m.day >= 1 && m.day <= 31;
export const momentsInOrder = () => moments.filter(hasDay).sort((a, b) => dateKey(a) - dateKey(b));
// The moment whose month and day comes up next at the school (today counts).
export function nextMoment(now = new Date()) {
  const today = dateKey({ month: Number(fmt(now, { month: "numeric" })), day: Number(fmt(now, { day: "numeric" })) });
  const all = momentsInOrder();
  const hit = all.find((m) => dateKey(m) >= today) || all[0];
  return hit ? { ...hit, today: dateKey(hit) === today } : null;
}

// ─── Which pages exist ───────────────────────────────────────
// A page is on when its switch is on and, for the pages that need their own data
// file, when that file has something in it.
const needs = {
  coach: () => !!(headCoach && headCoach.name),
  lastseason: () => !!(lastSeason && lastSeason.season),
  rivalry: () => series.some((s) => (Number.isFinite(s.w) && Number.isFinite(s.l)) || s.note || (s.meetings || []).length),
  jerseys: () => Object.keys(jerseys).length > 0,
  rosters: () => rosters.length > 0,
  playoffs: () => postseason.length > 0,
  honors: () => honors.length > 0,
  standings: () => !!site.league || (standings.groups || []).length > 0, // an independent has no table
};
// Last season has one page, /season-2025-26. /lastseason only leads there, and it is on even
// when no source has the games.
export const pageOn = (id) => {
  if (id === "home") return true;
  if (/^season-/.test(id)) return (flags.pages.seasons !== false && hasGames(id.slice(7))) || (id === lastSeasonId && pageOn("lastseason"));
  if (/^player\//.test(id)) return flags.pages.roster !== false && !!playerBySlug(id.slice(7));
  if (!Object.prototype.hasOwnProperty.call(flags.pages, id) || flags.pages[id] === false) return false;
  return needs[id] ? needs[id]() : true;
};
// Same question for an address: "/player/first-last", "/schedule#may". Outside links are always fine.
export const linkOn = (href) => !/^\//.test(href || "") || pageOn(String(href).replace(/[?#].*$/, "").replace(/^\/+|\/+$/g, "") || "home");
// Every address that is switched on, home first.
export const pagesOn = () => [
  "home",
  ...Object.keys(flags.pages).filter((id) => id !== "lastseason" && pageOn(id)),
  ...new Set([lastSeasonId, ...seasonsWithGames().map((s) => `season-${s}`)].filter((id) => id && pageOn(id))),
  ...playerPages().map((p) => `player/${p.slug}`).filter(pageOn),
].map((id) => (id === "home" ? "/" : `/${id}`));
