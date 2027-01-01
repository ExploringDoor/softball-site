// Words and dates. Only formatting: no program fact is written here.
import { site } from "../data/site";

// ─── Words ───────────────────────────────────────────────────
// "{mascot}" style tokens in menu labels and headings.
export const fill = (s) => String(s || "")
  .replace(/\{mascot\}/g, site.mascot).replace(/\{league\}/g, site.leagueShort || site.league)
  .replace(/\{stats\}/g, site.statsName).replace(/\{school\}/g, site.schoolShort);

// "Boys Basketball" in the middle of a sentence.
export const sportWords = String(site.sport || "basketball").toLowerCase();

export const plural = (n, one, many) => `${n.toLocaleString()} ${n === 1 ? one : many || one + "s"}`;

// Accents and apostrophes out, so "José D'Angelo" gives a clean address and clean initials.
// These letters have no plain letter inside them, so they are spelled out.
const LETTERS = { ø: "o", ł: "l", đ: "d", ð: "d", þ: "th", æ: "ae", œ: "oe", ß: "ss", ı: "i" };
const plain = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’.]/g, "")
  .replace(/[øłđðþæœßı]/gi, (c) => { const to = LETTERS[c.toLowerCase()] || c; return c === c.toLowerCase() ? to : to[0].toUpperCase() + to.slice(1); });
export const slug = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// A nickname in quotes or brackets is skipped: Augustus "Gus" Donohue is AD.
export const initials = (name, max = 3) =>
  plain(name).replace(/(\S\s+)["“(][^"”)]*["”)]/g, "$1").replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean).map((w) => (/^\d+$/.test(w) ? w : w[0].toUpperCase())).join("").slice(0, max);
// "First Last Jr." is Coach Last.
export const lastName = (name) => String(name || "").trim().replace(/,?\s+(jr\.?|sr\.?|i{2,3}|iv)$/i, "").split(/\s+/).slice(-1)[0] || "";

// What a sentence calls a player: the first name, or the whole name when it starts with one
// initial ("J. Smith", "T. J. O'Brien").
export const firstName = (name) => { const w = String(name || "").trim().split(/\s+/)[0]; return /^\p{L}\.?$/u.test(w) ? String(name).trim() : w; };

// ─── Dates ───────────────────────────────────────────────────
const TZ = site.timeZone || "America/New_York";
// A tip time typed with its own offset ("2026-12-29T19:00:00-05:00") prints as it is typed: the
// day and the clock at the gym, in whatever time zone the game is played. The offset still sets
// the moment, so a countdown is right for a reader anywhere. Anything else (a Date, a moment in
// time) prints in the school's own time zone.
const TYPED = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})$/;
const wall = (iso) => { const m = typeof iso === "string" && TYPED.exec(iso); return m ? [new Date(`${m[1]}:00Z`), "UTC"] : [new Date(iso), TZ]; };
export const fmt = (iso, o) => { const [at, timeZone] = wall(iso); return at.toLocaleDateString("en-US", { timeZone, ...o }); };
// The day at the school as "2026-12-29", for a tip time or a moment in time. Two of them compare as text.
export const dayOf = (at) => new Date(at).toLocaleDateString("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
export const fmtTime = (iso) => { const [at, timeZone] = wall(iso); return at.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" }); };
// A plain day ("2026-12-19"), which has no time zone. "2019-03" prints as March
// 2019, and anything that is not a date ("Winter 1974") prints as it is.
export const fmtDay = (d, o = { month: "short", day: "numeric", year: "numeric" }) => {
  const s = String(d || "");
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T12:00:00`).toLocaleDateString("en-US", o);
  if (/^\d{4}-\d{2}$/.test(s)) return new Date(`${s}-15T12:00:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  return s;
};
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
