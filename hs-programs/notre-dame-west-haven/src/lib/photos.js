// Pictures from every data file: the ones of a title, a season, a player, the face
// that goes with an alumni name, and the credits all of them need.
import { site, homeFeature } from "../data/site";
import { sets } from "../data/albums";
import { titles } from "../data/titles";
import { gallery, wall, heads, figures, moreCredits, creditLines } from "../data/photos";
import { portraits } from "../data/alumni";
import { players } from "../data/players";
import { eras } from "../data/history";
import { moments } from "../data/moments";
import { news } from "../data/news";
import { headCoach, staff, staffPhotos } from "../data/coaches";
import { allTitles, titlesNewest, levelOf } from "./derive";
import { playerNow } from "./players";

const real = (list) => (list || []).filter((p) => p && p.src);
// The same file can be listed in two places. It shows once.
export const once = (list) => list.filter((p, i) => list.findIndex((x) => x.src === p.src) === i);

const newestFirst = (list) => list.map((s, i) => ({ s, i })).sort((a, b) => String(b.s.season || "").localeCompare(String(a.s.season || "")) || a.i - b.i).map((x) => x.s);

// Photo sets with at least one photo, newest season first.
export const photoSets = newestFirst(sets.map((s) => ({ ...s, photos: real(s.photos) })).filter((s) => s.photos.length));

// ─── Titles ──────────────────────────────────────────────────
// The title a set belongs to: titleKey ("2019-league-2"), else the first title of its year and level.
export const titleOfSet = (s) => (s.titleKey ? allTitles.find((t) => t.key === s.titleKey) : s.year ? allTitles.find((t) => t.year === s.year && t.level === s.level) : null) || null;
const setsOfTitle = (t) => photoSets.filter((s) => (titleOfSet(s) || {}).key === t.key);
// Everything there is from one title: its own photos, then every set of it.
export const titlePhotos = (t) => once([...real(t.photos), ...setsOfTitle(t).flatMap((s) => s.photos)]);
// sub: the line under the first set of the title, for a title without a score.
export const titlesWithPhotos = () => titlesNewest().map((t) => ({ ...t, photos: titlePhotos(t), sub: (setsOfTitle(t).find((s) => s.sub) || {}).sub || "" })).filter((t) => t.photos.length);
// For the Photos page: every set (the first one of a title brings the photos from titles.js along),
// and a set for each title whose pictures are only in titles.js. A set marked seasonOnly (roster photos
// of students who have left) stays on the page of its season and is not here.
export const everySet = () => {
  const own = new Map(allTitles.filter((t) => real(t.photos).length).map((t) => [t.key, t]));
  const all = photoSets.filter((s) => !s.seasonOnly).map((s) => {
    const t = titleOfSet(s), extra = t && own.get(t.key);
    if (extra) own.delete(t.key);
    return extra ? { ...s, photos: once([...real(extra.photos), ...s.photos]) } : s;
  });
  return newestFirst([...all, ...[...own.values()].map((t) => ({ id: t.key, title: `${t.year} ${levelOf(t.level).label}`, season: t.season, photos: real(t.photos) }))]);
};

// A list shows faces only when at least half of them are real photos. Fewer, and the tiles are
// a stack of letters: then the list goes without.
export const mostlyFaces = (list, has) => list.length > 0 && list.filter(has).length * 2 >= list.length;

// ─── People and seasons ──────────────────────────────────────
const dated = (list, season) => real(list).map((p) => ({ p, start: Number(String(p.season || season || "").slice(0, 4)) || null }));
const everything = () => [...photoSets.flatMap((s) => dated(s.photos, s.season)), ...allTitles.flatMap((t) => dated(t.photos, t.season)), ...dated(gallery)];
// Photos whose who list names this player of today. One from more than three seasons back shows a namesake.
export const photosOf = (name) => once(everything().filter(({ p, start }) => (p.who || []).includes(name) && (!start || start >= Number(site.season.slice(0, 4)) - 3)).map((x) => x.p));
export const setsOfSeason = (season) => photoSets.filter((s) => s.season === season);
// Title photos and single photos of a season that are not already in one of its sets.
export const loosePhotosOf = (season) => {
  const inSets = new Set(setsOfSeason(season).flatMap((s) => s.photos.map((p) => p.src)));
  return once([...allTitles.filter((t) => t.season === season).flatMap((t) => real(t.photos)), ...real(gallery).filter((p) => p.season === season)]).filter((p) => !inSets.has(p.src));
};
// The face for a name in a list, or null: the portrait in alumni.js (with a class year on
// both sides, the years must agree), else the photo of a player who is still on the roster.
export const alumFace = (name, classOf, year) => {
  const p = Object.prototype.hasOwnProperty.call(portraits, name) ? portraits[name] : null;
  if (p && p.src && !(p.classOf && classOf && p.classOf !== classOf)) return p;
  const now = year || classOf ? playerNow(name, { year, classOf }) : null;
  return now && now.photo ? { src: now.photo, pos: now.photoPos } : null;
};

// ─── Credits ─────────────────────────────────────────────────
// Every Commons photo in the data, once each, with what its license asks for.
export function commonsCredits() {
  const found = [
    ...Object.entries(portraits).map(([name, p]) => ({ ...p, title: name })),
    ...photoSets.flatMap((s) => s.photos), ...titles.flatMap((t) => real(t.photos)), ...gallery, ...wall,
    ...Object.values(heads), ...Object.values(figures), ...players.flatMap((p) => real(p.shots)),
    ...(headCoach ? [headCoach.wide, ...(headCoach.photos || [])] : []), ...eras.map((e) => e.photo), ...moments.map((m) => m && m.photo), ...news.map((n) => n && n.photo), ...staff, ...staffPhotos, homeFeature, site.hero, ...moreCredits,
  ].filter((p) => p && p.from === "commons" && (p.author || p.url));
  return found.filter((p, i) => found.findIndex((x) => (x.url || x.src) === (p.url || p.src)) === i)
    .map((p) => ({ title: p.title || (p.who || []).join(", ") || p.caption || p.alt || "Photo", author: p.author || "", license: p.license || "", licenseUrl: p.licenseUrl || "", url: p.url || "" }));
}
export const usesCollegePhotos = () => Object.values(portraits).some((p) => p && p.from === "college");
// Where this site's pictures come from, for the Policies page: site.photoSources as typed
// (["the school's athletics site", "Wikimedia Commons"]), else only what the data proves:
// Commons credits, college headshots, a school credit line. [] and the page says nothing.
export const photoSources = () => ((site.photoSources || []).length ? site.photoSources
  : [creditLines.school && "the school", usesCollegePhotos() && "official college athletics sites", commonsCredits().length > 0 && "Wikimedia Commons"].filter(Boolean));
