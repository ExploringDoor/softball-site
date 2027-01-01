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

// Parts of a line joined with ". ": a part that already ends in a period does not get a second
// one ("Pistons.. Hall of fame"). The line itself ends without a period.
export const dots = (parts) => parts.filter(Boolean).map((t) => String(t).trim().replace(/[.\s]+$/, "")).filter(Boolean).join(". ");
// A sentence ends with exactly one period, unless it already ends with one, "!" or "?".
export const stop = (s) => { const t = String(s || "").trim(); return !t || /[.!?]["”’)]?$/.test(t) ? t : `${t}.`; };

// ─── Dates ───────────────────────────────────────────────────
const TZ = site.timeZone || "America/New_York";
// A tip time ("2026-12-29T19:00:00-05:00") in the school's own time zone.
export const fmt = (iso, o) => new Date(iso).toLocaleDateString("en-US", { timeZone: TZ, ...o });
// The day at the school as "2026-12-29", for a tip time or a moment in time. Two of them compare as text.
export const dayOf = (at) => new Date(at).toLocaleDateString("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
// A game played in another time zone keeps the local tip time the schedule prints, with the zone's name:
// "8:00 PM Central". The offset in iso is that of the place where the game is played.
const homeOffset = (at) => { const p = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "longOffset" }).formatToParts(at).find((x) => x.type === "timeZoneName"); const m = /([+-])(\d\d):?(\d\d)?/.exec((p && p.value) || ""); return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] || 0)) : 0; };
const isoOffset = (iso) => { const m = /([+-])(\d\d):(\d\d)$/.exec(String(iso)); return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : null; };
const AWAY_ZONES = { "-300": "Eastern", "-360": "Central", "-420": "Mountain", "-480": "Pacific" }; // winter offsets
export const fmtTime = (iso) => {
  const at = new Date(iso), there = isoOffset(iso);
  if (there !== null && there !== homeOffset(at) && AWAY_ZONES[there] && /T(\d\d):(\d\d)/.test(iso)) {
    const [, h, m] = /T(\d\d):(\d\d)/.exec(iso);
    return `${((Number(h) + 11) % 12) + 1}:${m} ${Number(h) < 12 ? "AM" : "PM"} ${AWAY_ZONES[there]}`;
  }
  return at.toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
};
// A plain day ("2026-12-19"), which has no time zone. "2019-03" prints as March
// 2019, and anything that is not a date ("Winter 1974") prints as it is.
export const fmtDay = (d, o = { month: "short", day: "numeric", year: "numeric" }) => {
  const s = String(d || "");
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T12:00:00`).toLocaleDateString("en-US", o);
  if (/^\d{4}-\d{2}$/.test(s)) return new Date(`${s}-15T12:00:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  return s;
};
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
