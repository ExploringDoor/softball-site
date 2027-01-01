// This season's players: roster.js joined with what players.js has for each of
// them. Page addresses, sorting, season lines, highs, career points, stat leaders.
import { site } from "../data/site";
import { roster } from "../data/roster";
import { players } from "../data/players";
import { honors } from "../data/honors";
import { slug, lastName, stop } from "./format";

const known = Number.isFinite;
const list = (v) => (Array.isArray(v) ? v : []);
// The address of a player: the slug, cleaned up like one, else the name, else the number.
export const keyOf = (p) => slug(p.slug || p.name) || `no-${p.num || "0"}`;
// players.js by address. Two records of one player (a row per season in the research) become one.
const records = new Map();
for (const p of players.filter((x) => x && x.name)) {
  const had = records.get(keyOf(p));
  records.set(keyOf(p), had ? { ...p, ...had, ...Object.fromEntries(["shots", "honors", "notes", "seasons", "log"].map((k) => [k, [...list(had[k]), ...list(p[k])]])) } : p);
}

// No honors in players.js: the player's rows in honors.js do, newest first. A row more
// than four seasons old belongs to a namesake.
const picks = (name) => honors.filter((h) => h.name === name && h.year > Number(site.season.slice(0, 4)) - 4).sort((a, b) => b.year - a.year);
// "All conference" and "Second team" read as one: "All conference second team". Only the first
// letter turns small, so a name keeps its capitals ("All league first team Catholic League Blue").
// A team that already is the whole honor ("AP All-State first team", "All-Metro League second
// team") prints alone: the kind in front of it would only say it twice.
const PLACE = /^(first|second|third|fourth|fifth|honorable|special)\b/i, PLACED = /\b(first|second|third|fourth|fifth) team\b|\bhonorable mention\b/i;
const plainWords = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const saysIt = (h) => !PLACE.test(h.team) && (PLACED.test(h.team) || plainWords(h.team).includes(plainWords(h.honor)));
export const honorWords = (h) => (h.honor && h.team && saysIt(h) ? h.team : [h.honor, h.team].filter(Boolean).reduce((a, b) => (PLACE.test(b) ? `${a} ${b.charAt(0).toLowerCase()}${b.slice(1)}` : `${a}, ${b}`)));
// A pick that is not a player's: who "coach" or "team" on the row, or what the row itself says.
export const isPlayerPick = (h) => !h.who && !/\bcoach\b/i.test(h.honor || "") && ![site.name, site.school, site.schoolShort, site.mascot].includes(h.name) && !/\b(team|staff)$/i.test(h.name || "");

// One entry per roster row: number, name, class, position and height from roster.js,
// everything else (photo, shots, honors, notes, seasons, log) from players.js.
const squad = roster.filter((p) => p && p.name).map((row) => {
  const rec = records.get(keyOf(row)) || {}, own = list(rec.honors), won = own.length ? [] : picks(row.name);
  return {
    ...rec, ...row, num: String(row.num ?? ""), slug: keyOf(row), path: `/player/${keyOf(row)}`,
    honors: own.length ? own : won.map((h) => `${honorWords(h)}, ${h.year}`),
    votedBy: [...new Set(won.map((h) => h.by).filter(Boolean))], // who picked them, for the source line
    shots: list(rec.shots), notes: list(rec.notes), seasons: list(rec.seasons), log: list(rec.log),
  };
});
export const playerBySlug = (s) => squad.find((p) => p.slug === s) || null;
// The player on this season's roster with this name, when the year of the row and the
// class fit. A name from 1987, or a class that has graduated, is a namesake: null.
export const playerNow = (name, { year, classOf } = {}) => {
  const p = squad.find((x) => x.name === name), start = Number(site.season.slice(0, 4));
  return p && (!year || Number(String(year).slice(0, 4)) >= start - 3) && (!classOf || classOf > start) ? p : null;
};

// ─── Sorting ─────────────────────────────────────────────────
// Every order copes with a missing number, class or height: unknown goes last.
const CLASS = { sr: 4, jr: 3, so: 2, fr: 1 };
const numOf = (p) => (/^\d+$/.test(p.num) ? Number(p.num) + (p.num === "00" ? -0.5 : 0) : Infinity);
const byName = (a, b) => lastName(a.name).localeCompare(lastName(b.name)) || a.name.localeCompare(b.name);
const byNum = (a, b) => (numOf(a) === numOf(b) ? byName(a, b) : numOf(a) - numOf(b));
const rank = (p) => CLASS[String(p.cls || "").toLowerCase().slice(0, 2)] || 0;
const sorters = { num: byNum, name: byName, cls: (a, b) => rank(b) - rank(a) || byNum(a, b) };
export const hasOnRoster = (key) => squad.some((p) => p[key]);
export const playerPages = (sort) => [...squad].sort(sorters[sort] || (hasOnRoster("num") ? byNum : byName));

// ─── Published numbers ───────────────────────────────────────
export const STATS = [
  { avg: "ppg", total: "pts", label: "Points", one: "point", short: "PTS" },
  { avg: "rpg", total: "reb", label: "Rebounds", one: "rebound", short: "REB" },
  { avg: "apg", total: "ast", label: "Assists", one: "assist", short: "AST" },
  { avg: "spg", total: "stl", label: "Steals", one: "steal", short: "STL" },
  { avg: "bpg", total: "blk", label: "Blocks", one: "block", short: "BLK" },
];
export const SHOOTING = [["fg", "Field goals"], ["three", "Three pointers"], ["ft", "Free throws"]];

// A per game number: as printed, or worked out when the source prints totals and games.
export const perGame = (line, st) => {
  if (!line) return null;
  if (known(line[st.avg])) return line[st.avg];
  return known(line[st.total]) && line.gp > 0 ? Math.round((line[st.total] / line.gp) * 10) / 10 : null;
};
// What one season line can show: per game numbers when there are any, else the printed totals.
export const lineNumbers = (line) => {
  const pick = (value) => STATS.map((st) => ({ ...st, value: line ? value(st) : null })).filter((x) => known(x.value));
  const per = pick((st) => perGame(line, st));
  return per.length ? { per: true, rows: per } : { per: false, rows: pick((st) => line[st.total]) };
};
export const shotsOf = (line) => SHOOTING.filter(([k]) => line && line[k]);
export const linesOf = (p) => [...p.seasons].sort((a, b) => String(b.season).localeCompare(String(a.season)));
export const currentLine = (p) => p.seasons.find((s) => s.season === site.season && !s.team) || null;

// Career points for this program: only when two or more seasons in a row are
// listed and every one of them has a printed total. Otherwise null.
export function careerPoints(p) {
  const own = linesOf(p).filter((s) => !s.team);
  const years = own.map((s) => Number(String(s.season).slice(0, 4)));
  const whole = own.length > 1 && own.every((s) => known(s.pts)) && years.every((y, i) => i === 0 || years[i - 1] - y === 1);
  return whole ? { pts: own.reduce((a, s) => a + s.pts, 0), best: Math.max(...own.map((s) => s.pts)), from: own[own.length - 1].season, to: own[0].season, seasons: own.length } : null;
}

// Which season a date belongs to: anything from July on is the new one.
export const seasonOfDate = (date) => {
  const y = Number(String(date).slice(0, 4)), start = Number(String(date).slice(5, 7)) >= 7 ? y : y - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, "0")}`;
};
const LOG = [...STATS.map((s) => [s.total, s.label, s.short]), ["three", "Threes made", "3PM"]];
// The game log by season, newest first, with only the columns somebody printed.
export function logOf(p) {
  const rows = p.log.filter((g) => g && g.date).sort((a, b) => b.date.localeCompare(a.date));
  const colsOf = (list) => LOG.filter(([k]) => list.some((g) => known(g[k]))).map(([key, label, short]) => ({ key, label, short }));
  const cols = colsOf(rows);
  return {
    cols,
    // Each season shows only the columns somebody printed for that season.
    seasons: [...new Set(rows.map((g) => seasonOfDate(g.date)))].map((season) => { const own = rows.filter((g) => seasonOfDate(g.date) === season); return { season, rows: own, cols: colsOf(own) }; }),
    missing: [...new Set(rows.map((g) => seasonOfDate(g.date)))].some((season) => { const own = rows.filter((g) => seasonOfDate(g.date) === season), cs = colsOf(own); return own.some((g) => cs.some((c) => !known(g[c.key]))); }),
    // The best game in each column. A "best" needs four games with that number printed and a
    // number worth the word: "Best games: 2 rebounds" from two lines of a game story is not one.
    highs: cols.map((c) => {
      const has = rows.filter((g) => known(g[c.key]));
      const best = has.reduce((a, g) => (a && a[c.key] >= g[c.key] ? a : g), null);
      // Here this season's log prints points only, so a "best" in rebounds or assists would come from a few
      // Sweet 16 box scores and could sit under the player's own season average. A column counts only
      // when every game on the page has it.
      return has.length > 3 && has.length === rows.length && best[c.key] > 2 ? { ...c, value: best[c.key], game: best } : null;
    }).filter(Boolean),
    // Nothing but zeros (one scoreless game): no log is shown at all.
    blank: rows.every((g) => cols.every((c) => !g[c.key])),
  };
}

// ─── Stat leaders ────────────────────────────────────────────
// The top of each category from the season lines in players.js. This season when
// it has numbers, else the newest earlier season, clearly labelled. A category
// needs two players with a number: one published line does not make a leader. A per game
// leader has played at least half as many games as the busiest teammate: three games do
// not make an average.
export function statLeaders(top = 3) {
  const own = squad.flatMap((p) => p.seasons.filter((s) => !s.team).map((line) => ({ p, line })));
  const seasons = [...new Set(own.map((x) => x.line.season))].sort().reverse();
  for (const season of [site.season, ...seasons.filter((s) => s !== site.season)]) {
    const groups = STATS.map((st) => {
      const most = Math.max(0, ...own.filter((x) => x.line.season === season).map((x) => x.line.gp || 0));
      const rows = own.filter((x) => x.line.season === season && (!x.line.gp || x.line.gp * 2 >= most)).map((x) => ({ player: x.p, value: perGame(x.line, st) })).filter((r) => r.value > 0);
      return { key: st.avg, label: st.label, rows: rows.sort((a, b) => b.value - a.value).slice(0, top) };
    }).filter((g) => g.rows.length > 1);
    if (groups.length) {
      const used = own.filter((x) => x.line.season === season).map((x) => x.p);
      return {
        season, current: season === site.season, groups,
        source: [...new Set(own.filter((x) => x.line.season === season).map((x) => x.line.source).filter(Boolean))].map(stop).join(" "),
        through: season === site.season ? used.map((p) => p.through).filter(Boolean).sort().slice(-1)[0] || "" : "",
      };
    }
  }
  return null;
}
