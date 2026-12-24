// Everything the pages work out from the data files: records, counts, the next
// game, milestone bars. No program fact is written here, only arithmetic.
import { site, flags, ticker as tickerOverride, countUp as countUpOverride, chase as chaseOverride } from "../data/site";
import { games as rawGames, opponents } from "../data/schedule";
import { seasons, seasonDetail } from "../data/seasons";
import { lastSeason } from "../data/lastSeason";
import { titles, levels } from "../data/titles";
import { headCoach } from "../data/coaches";
import { college, pros } from "../data/alumni";
import { moments } from "../data/moments";
import { series } from "../data/rivalry";
import { jerseys } from "../data/jerseys";
import { players } from "../data/players";

// ─── Words ───────────────────────────────────────────────────
// "{mascot}" style tokens in menu labels and headings.
export const fill = (s) => String(s || "")
  .replace(/\{mascot\}/g, site.mascot).replace(/\{league\}/g, site.leagueShort || site.league)
  .replace(/\{stats\}/g, site.statsName).replace(/\{school\}/g, site.schoolShort);
export const plural = (n, one, many) => `${n.toLocaleString()} ${n === 1 ? one : many || one + "s"}`;
export const ordinal = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
export const initials = (name = "", max = 3) =>
  String(name).replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean).map((w) => (/^\d+$/.test(w) ? w : w[0].toUpperCase())).join("").slice(0, max);
export const slug = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ─── Dates ───────────────────────────────────────────────────
const TZ = site.timeZone || "America/New_York";
// A tip time ("2026-12-29T19:00:00-05:00") in the school's own time zone.
export const fmt = (iso, o) => new Date(iso).toLocaleDateString("en-US", { timeZone: TZ, ...o });
export const fmtTime = (iso) => new Date(iso).toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
// A plain day ("2026-12-19"), which has no time zone.
export const day = (d) => new Date(`${d}T12:00:00`);
export const fmtDay = (d, o = { month: "short", day: "numeric", year: "numeric" }) => (d ? day(d).toLocaleDateString("en-US", o) : "");
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// ─── This season ─────────────────────────────────────────────
export const gameTime = (g) => new Date(g.iso).getTime();
export const allGames = [...rawGames].filter((g) => g && g.iso && Number.isFinite(gameTime(g))).sort((a, b) => gameTime(a) - gameTime(b));
export const counts = (g) => g.type !== "scrimmage";
export const isWin = (g) => !!g.result && g.result.us > g.result.them;
export const where = (g) => (g.site === "H" ? "Home" : g.site === "N" ? "Neutral" : "Away");
export const versus = (g) => (g.site === "A" ? "at" : "vs");
export const placeOf = (g) => (g.site === "H" ? site.gym : g.place || (g.site === "A" ? "Away" : "Neutral floor"));
export const oppInfo = (name) => opponents[name] || {};
export const scoreText = (g) => (g.result ? `${g.result.us}-${g.result.them}${g.result.ot ? (g.result.ot > 1 ? ` (${g.result.ot}OT)` : " (OT)") : ""}` : "");

// The next game that has no result yet. A game stays "next" for three hours after tip.
export const nextGame = (now = Date.now()) => allGames.find((g) => !g.result && gameTime(g) + 3 * 3600000 >= now) || null;
export const upcomingGames = (n = 6, now = Date.now()) => allGames.filter((g) => !g.result && gameTime(g) + 3 * 3600000 >= now).slice(0, n);
export const lastResult = () => [...allGames].reverse().find((g) => g.result && counts(g)) || null;

export function seasonRecord() {
  const r = { w: 0, l: 0, cw: 0, cl: 0, hw: 0, hl: 0, aw: 0, al: 0, pf: 0, pa: 0, played: 0, streak: "" };
  let run = 0, kind = "";
  for (const g of allGames) {
    if (!g.result || !counts(g)) continue;
    const win = isWin(g);
    r.played++; r.pf += g.result.us; r.pa += g.result.them;
    win ? r.w++ : r.l++;
    if (g.conf) win ? r.cw++ : r.cl++;
    if (g.site === "H") win ? r.hw++ : r.hl++; else win ? r.aw++ : r.al++;
    const k = win ? "W" : "L";
    if (k === kind) run++; else { kind = k; run = 1; }
  }
  r.streak = kind ? `${kind}${run}` : "";
  return r;
}

// ─── History ─────────────────────────────────────────────────
export const knownSeasons = seasons.filter((s) => Number.isFinite(s.w) && Number.isFinite(s.l));
const currentListed = seasons.some((s) => s.season === site.season);
// All time record: every season with a known record, plus this season's finals
// when this season is not already a row in seasons.js.
export function programRecord() {
  const base = knownSeasons.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l }), { w: 0, l: 0 });
  if (currentListed) return { ...base, seasons: knownSeasons.length };
  const cur = seasonRecord();
  return { w: base.w + cur.w, l: base.l + cur.l, seasons: knownSeasons.length };
}
// Head coach career record: the base through last season plus this season.
export function coachRecord() {
  const b = (headCoach && headCoach.careerBase) || null;
  if (!b || !Number.isFinite(b.w)) return null;
  const cur = b.through === site.season ? { w: 0, l: 0 } : seasonRecord();
  return { w: b.w + cur.w, l: (b.l || 0) + cur.l };
}
// The head coach's record at this school: his seasons in seasons.js plus this season's finals.
export function coachHere() {
  if (!headCoach || !headCoach.name) return null;
  const mine = knownSeasons.filter((s) => s.coach === headCoach.name);
  const base = mine.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l }), { w: 0, l: 0 });
  const cur = mine.some((s) => s.season === site.season) ? { w: 0, l: 0 } : seasonRecord();
  return { w: base.w + cur.w, l: base.l + cur.l };
}
export const nextMilestone = (n) => { const step = n >= 300 ? 100 : n >= 100 ? 50 : 25; return (Math.floor(n / step) + 1) * step; };

export const titlesOf = (key) => titles.filter((t) => t.level === key).sort((a, b) => a.year - b.year);
export const titleCounts = () => levels.map((lv) => ({ ...lv, n: titlesOf(lv.key).length })).filter((lv) => lv.n > 0);
export const levelOf = (key) => levels.find((lv) => lv.key === key) || { key, label: key, short: key, plural: key, one: key };
export const firstYear = () => {
  if (site.firstSeason) return Number(String(site.firstSeason).slice(0, 4));
  return seasons.length ? Number(String(seasons[0].season).slice(0, 4)) : null;
};

// Season pages: last season plus any older season with game by game detail.
export const detailFor = (season) => {
  if (lastSeason && lastSeason.season === season) return lastSeason;
  return seasonDetail[season] ? { season, ...seasonDetail[season] } : null;
};
export const hasGames = (season) => { const d = detailFor(season); return !!(d && d.games && d.games.length); };
export const seasonsWithGames = () => [...new Set([lastSeason && lastSeason.season, ...Object.keys(seasonDetail)].filter(Boolean))].filter(hasGames).sort().reverse();
export const seasonRow = (season) => seasons.find((s) => s.season === season) || null;
export const recordOf = (games) => games.reduce((a, g) => (g.us > g.them ? { ...a, w: a.w + 1 } : g.us < g.them ? { ...a, l: a.l + 1 } : a), { w: 0, l: 0 });

// ─── Home page blocks ────────────────────────────────────────
const upper = (s) => String(s).toUpperCase();
export function tickerItems() {
  if (tickerOverride && tickerOverride.length) return tickerOverride;
  const out = [];
  for (const lv of titleCounts()) out.push(upper(`${lv.n} ${lv.n === 1 ? lv.one : lv.plural}`));
  const p = programRecord();
  if (p.w >= 100) out.push(`${p.w.toLocaleString()} WINS`);
  const fy = firstYear();
  if (fy) out.push(`SINCE ${fy}`);
  if (site.footWord) out.push(upper(site.footWord));
  const latest = [...titles].sort((a, b) => b.year - a.year)[0];
  if (latest) out.push(upper(`${latest.year} ${levelOf(latest.level).label}`));
  return out;
}
export function countUpItems() {
  if (countUpOverride && countUpOverride.length) return countUpOverride.slice(0, 5);
  const out = titleCounts().slice(0, 3).map((lv) => ({ n: lv.n, label: lv.n === 1 ? lv.one : lv.plural }));
  const p = programRecord();
  if (p.w) out.push({ n: p.w, label: "All time wins" });
  const c = coachRecord();
  if (c && out.length < 5) out.push({ n: c.w, label: `Coach ${headCoach.last || headCoach.name} wins` });
  const next = college.length + pros.length;
  if (next && out.length < 5) out.push({ n: next, label: "College and pro players" });
  return out.slice(0, 5);
}
export function chaseItems() {
  if (chaseOverride && chaseOverride.length) return chaseOverride;
  const out = [];
  const h = coachHere();
  if (h && h.w) { const goal = nextMilestone(h.w); out.push({ now: h.w, goal, label: `Coach ${headCoach.last || headCoach.name} wins at ${site.schoolShort}`, note: `${plural(goal - h.w, "win")} from ${goal.toLocaleString()} at ${site.schoolShort}, counted from the school paper and this season's results`, href: "/coach" }); }
  const p = programRecord();
  if (p.w) { const goal = nextMilestone(p.w); out.push({ now: p.w, goal, label: `Wins since ${firstYear()}`, note: `${plural(goal - p.w, "win")} from ${goal.toLocaleString()}, counted from each head coach's record`, href: "/seasons" }); }
  for (const lv of titleCounts()) if (lv.chase) out.push({ now: lv.n, goal: lv.n + 1, label: lv.plural, note: `Chasing No. ${lv.n + 1}`, href: "/championships", steps: true });
  return out.slice(0, 5);
}
// The moment whose month and day comes up next on the calendar (today counts).
export function nextMoment(now = new Date()) {
  if (!moments.length) return null;
  const key = (m, d) => m * 100 + d;
  const today = key(now.getMonth() + 1, now.getDate());
  const sorted = [...moments].sort((a, b) => key(a.month, a.day) - key(b.month, b.day));
  const hit = sorted.find((m) => key(m.month, m.day) >= today) || sorted[0];
  return { ...hit, today: key(hit.month, hit.day) === today };
}
export const momentsInOrder = () => [...moments].sort((a, b) => a.month * 100 + a.day - (b.month * 100 + b.day));

// ─── Which pages exist ───────────────────────────────────────
// A page is on when its switch is on and, for the pages that need their own
// data file, when that file has something in it.
const needs = {
  rivalry: () => series.length > 0,
  jerseys: () => Object.keys(jerseys).length > 0,
  coach: () => !!(headCoach && headCoach.name),
};
export const pageOn = (id) => {
  if (id === "home") return true;
  if (/^season-/.test(id)) return flags.pages.seasons !== false && hasGames(id.slice(7));
  if (/^player\//.test(id)) return flags.pages.roster !== false && players.some((p) => p.slug === id.slice(7));
  if (!(id in flags.pages) || flags.pages[id] === false) return false;
  return needs[id] ? needs[id]() : true;
};
