// DATA CHECK, only while building (tools/audit.js prints it). Finds the mistakes that
// do not crash a page and so go unseen: a player record nobody shows, a title with
// no season, two files that disagree about a record, a made up name that was never
// replaced. Never part of the real site.
import * as siteFile from "../data/site";
import * as scheduleFile from "../data/schedule";
import * as rosterFile from "../data/roster";
import * as playersFile from "../data/players";
import * as titlesFile from "../data/titles";
import * as albumsFile from "../data/albums";
import * as photosFile from "../data/photos";
import * as alumniFile from "../data/alumni";
import * as recordsFile from "../data/records";
import * as honorsFile from "../data/honors";
import * as seasonsFile from "../data/seasons";
import * as lastSeasonFile from "../data/lastSeason";
import * as coachesFile from "../data/coaches";
import * as playoffsFile from "../data/playoffs";
import * as rostersFile from "../data/rosters";
import * as momentsFile from "../data/moments";
import * as rivalryFile from "../data/rivalry";
import * as standingsFile from "../data/standings";
import * as campsFile from "../data/camps";
import * as historyFile from "../data/history";
import * as jerseysFile from "../data/jerseys";
import * as newsFile from "../data/news";
import * as pressFile from "../data/press";
import * as sponsorsFile from "../data/sponsors";
import * as storeFile from "../data/store";
import { slug, recText, recordOf, seasonRecord, coachRecord, programRecord, outcome, unposted, scoreText, dayOf, seasonsInOrder, hasDay } from "./derive";
import { titleOfSet } from "./photos";
import { seasonOfDate, keyOf } from "./players";
import { routes } from "../routes";

// Every data file but statsDemo.js, whose players are made up for good.
const FILES = {
  site: siteFile, schedule: scheduleFile, roster: rosterFile, players: playersFile, titles: titlesFile, albums: albumsFile, photos: photosFile,
  alumni: alumniFile, records: recordsFile, honors: honorsFile, seasons: seasonsFile, lastSeason: lastSeasonFile, coaches: coachesFile, playoffs: playoffsFile,
  rosters: rostersFile, moments: momentsFile, rivalry: rivalryFile, standings: standingsFile, camps: campsFile, history: historyFile, jerseys: jerseysFile,
  news: newsFile, press: pressFile, sponsors: sponsorsFile, store: storeFile,
};
const { site, flags, nav, look } = siteFile, { games } = scheduleFile, { roster } = rosterFile, { players } = playersFile, { titles, levels } = titlesFile;
const { sets } = albumsFile, { gallery, wall, heads, figures } = photosFile, { portraits, college, pros, greats, hall } = alumniFile;
const { seasons, seasonDetail, programBase } = seasonsFile, { lastSeason } = lastSeasonFile, { headCoach, staffPhotos, coachHistory } = coachesFile;

const num = Number.isFinite;
const twice = (list) => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];
const LOOKS = { bar: ["crest", "paper", "mark"], next: ["row", "board", "line"], banners: ["wall", "rafters", "levels"], roster: ["faces", "numbers", "list"], coach: ["side", "wide", "record"], spark: ["fill", "line"] };

// The made up names of the kit: one of these words beside another word with a capital ("Lorem
// Ridge", "Walt Placeholder"), or a name only the kit uses. "NBA Draft", "Sample site" and
// "demo playbook" are no hits.
const MADE = "Example|Sample|Demo|Mock|Mockup|Standin|Proxy|Specimen|Filler|Fixture|Tester|Ipsum|Lorem|Placeholder|Tryout|Draft|Blank";
const NAMES = new RegExp(`\\b[A-Z][\\p{Ll}'’.-]+ (?:${MADE})\\b|\\b(?:${MADE}) [A-Z][\\p{L}'’.-]+|\\bTest Valley\\b|\\bTemplate High\\b|\\bZephyrs?\\b|\\bSampleville\\b|\\bPlaceholder:?|\\bexample\\.com\\b`, "gu");
export const madeUp = (text) => String(text).match(NAMES) || [];
const strings = (v) => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => [k, ...strings(x)]) : []);
// { "titles.js": ["Walt Placeholder", "Lorem Ridge"] }: what is still from the kit, by file.
export const leftovers = () => Object.fromEntries(Object.entries(FILES).map(([f, m]) => [`${f}.js`, [...new Set(strings({ ...m }).flatMap(madeUp))]]).filter(([, names]) => names.length));

// "-05:00" for the school's time zone at that moment.
const offsetAt = (ms) => (new Intl.DateTimeFormat("en-US", { timeZone: site.timeZone, timeZoneName: "longOffset" }).formatToParts(ms).find((p) => p.type === "timeZoneName").value.slice(3) || "+00:00");

export function dataNotes() {
  const out = [];
  const say = (file, words) => out.push(`${file}: ${words}`);
  const rowOf = (season) => seasonsInOrder.find((s) => s.season === season);
  const record = (s) => (s && num(s.w) && num(s.l) ? recText(s) : "");
  const some = (list, n = 6) => (list.length > n + 1 ? `${list.slice(0, n).join(", ")} and ${list.length - n} more` : list.join(", "));

  // site.js
  if (!site.host) say("site.js", "host is empty, so the link preview has no picture");
  if (/^https?:|\/$/.test(site.host || "")) say("site.js", "host is only the name, without https:// and without a slash at the end");
  if (site.firstSeason && seasonsInOrder[0] && seasonsInOrder[0].season < site.firstSeason) say("site.js", `firstSeason is ${site.firstSeason}, but seasons.js starts in ${seasonsInOrder[0].season}`);
  for (const id of nav.flatMap((n) => (n.children ? n.children.map((c) => c.id) : [n.id]))) if (!(id in flags.pages)) say("site.js", `the menu has "${id}", which is not in flags.pages`);
  for (const [key, list] of Object.entries(LOOKS)) if (!list.includes(look[key])) say("site.js", `look.${key} is "${look[key]}". It must be one of ${list.join(", ")}`);
  for (const id of [...Object.keys(heads), ...Object.keys(figures)]) if (!routes[id] && !/^season-/.test(id)) say("photos.js", `"${id}" in heads or figures is not a page`);

  // schedule.js
  for (const g of games) {
    if (!g) { say("schedule.js", "an empty row"); continue; }
    const at = new Date(g.iso).getTime();
    if (!g.iso) { say("schedule.js", `${g.opp}: no date, so the game shows nowhere`); continue; }
    if (!num(at)) { say("schedule.js", `${g.opp}: "${g.iso}" is not a date and time, so the game shows nowhere`); continue; }
    const day = `${g.iso.slice(0, 10)} ${g.opp}`, typed = (g.iso.match(/(?:Z|[+-]\d\d:?\d\d)$/) || [""])[0], real = offsetAt(at);
    if (!typed) say("schedule.js", `${day}: the time has no offset. Write ${g.iso}${real}`);
    else if (typed.replace("Z", "+00:00") !== real) say("schedule.js", `${day}: the time ends in ${typed}, but ${site.timeZone} is ${real} on that day${g.site === "H" ? "" : ". Fine only for a game in another time zone"}`);
    if (seasonOfDate(dayOf(g.iso)) !== site.season) say("schedule.js", `${day} is not in the ${site.season} season`);
    if (outcome(g) && at > Date.now()) say("schedule.js", `${day} has a result before it was played`);
  }
  const dated = games.filter((g) => g && g.iso && num(new Date(g.iso).getTime()));
  for (const d of twice(dated.map((g) => g.iso))) say("schedule.js", `two games at ${d}`);
  const quiet = dated.filter((g) => unposted(g)).length;
  if (quiet) say("schedule.js", `${quiet} game(s) are over with no result. The page says "Result not posted"`);
  // Every page counts the record from the schedule, so a missing game makes every page wrong.
  const us = (standingsFile.standings.groups || []).flatMap((g) => g.teams || []).find((t) => t.us), now = seasonRecord();
  if (us && num(us.w) && (us.w !== now.w || us.l !== now.l)) say("schedule.js", `the results add up to ${recText(now)}, standings.js says ${us.w}-${us.l}`);
  if (us && num(us.cw) && (us.cw !== now.conf.w || us.cl !== now.conf.l)) say("schedule.js", `the league games add up to ${recText(now.conf)}, standings.js says ${us.cw}-${us.cl}`);

  // roster.js and players.js
  const squad = roster.filter((p) => p && p.name), records = players.filter((p) => p && p.name), logs = {};
  for (const s of twice(squad.map(keyOf))) say("roster.js", `two players share the address /player/${s}. Give one a slug`);
  for (const [file, list] of [["roster.js", squad], ["players.js", records]]) for (const p of list) if (p.slug && p.slug !== slug(p.slug)) say(file, `the slug "${p.slug}" of ${p.name} becomes /player/${keyOf(p)}. Type it that way`);
  for (const s of twice(records.map(keyOf))) say("players.js", `${records.find((p) => keyOf(p) === s).name} has two records in players.js. The page puts them together, but write one record with both seasons in it`);
  for (const p of records) {
    if (!squad.some((r) => keyOf(r) === keyOf(p))) say("players.js", `${p.name} is not in roster.js, so nothing about this player shows`);
    for (const g of p.log || []) {
      if (!g || !g.date) { say("players.js", `${p.name}: a game in the log has no date`); continue; }
      if (seasonOfDate(g.date) !== site.season) continue;
      const game = dated.find((x) => x.iso.slice(0, 10) === g.date);
      const odd = !game ? `no game on the schedule on ${g.date}`
        : game.opp !== g.opp ? `${g.date} is ${g.opp} here and ${game.opp} on the schedule`
        : g.res && !g.res.includes(scoreText(game).split(" ")[0]) ? `${g.date} is ${g.res} here and ${scoreText(game)} on the schedule` : "";
      if (odd) (logs[odd] = logs[odd] || []).push(p.name);
    }
    for (const line of p.seasons || []) {
      const rows = (p.log || []).filter((g) => g && g.date && seasonOfDate(g.date) === line.season);
      if (rows.length && rows.length === line.gp) for (const k of ["pts", "reb", "ast", "stl", "blk"]) {
        const sum = rows.every((g) => num(g[k])) ? rows.reduce((a, g) => a + g[k], 0) : null;
        if (sum != null && num(line[k]) && sum !== line[k]) say("players.js", `${p.name} ${line.season}: the log adds up to ${sum} ${k}, the season line says ${line[k]}`);
      }
      if (num(line.ppg) && num(line.pts) && line.gp && Math.abs(line.pts / line.gp - line.ppg) > 0.06) say("players.js", `${p.name} ${line.season}: ${line.pts} points in ${line.gp} games is not ${line.ppg} a game`);
      if (line.season === site.season && !line.team && !p.through) say("players.js", `${p.name} has a ${site.season} line but no through date, so career points and a milestone bar that include it are not shown`);
    }
  }
  for (const [odd, who] of Object.entries(logs)) say("players.js", `${who.length > 3 ? `${who[0]} and ${who.length - 1} more` : who.join(", ")}: ${odd}`);

  // titles.js, seasons.js, coaches.js: the same record everywhere
  if (seasons.some((s) => s && s.season === site.season)) say("seasons.js", `take the ${site.season} row out. This season is counted from schedule.js`);
  const bare = titles.filter((t) => seasonsInOrder.length && t.season && t.season !== site.season && !rowOf(t.season));
  if (bare.length) say("titles.js", `no row in seasons.js for the season of ${some(bare.map((t) => `${t.year} ${t.level}`))}`);
  for (const t of twice(titles.map((t) => `${t.year} ${t.level}`))) say("titles.js", `${t}: two titles of this level in this year, check that both are real`);
  for (const t of titles) {
    if (!levels.some((l) => l.key === t.level)) say("titles.js", `${t.year}: level "${t.level}" is not in levels`);
    if (!t.season) { say("titles.js", `${t.year} ${t.level} has no season`); continue; }
    if (![0, 1].includes(t.year - Number(t.season.slice(0, 4)))) say("titles.js", `${t.year} is not a year of ${t.season}`);
    const row = rowOf(t.season);
    if (row && t.record && record(row) && t.record !== record(row)) say("titles.js", `${t.year}: ${t.record} here, ${record(row)} in seasons.js`);
    if (row && t.coach && row.coach && t.coach !== row.coach) say("titles.js", `${t.year}: coach ${t.coach} here, ${row.coach} in seasons.js`);
  }
  for (const s of twice(seasonsInOrder.map((x) => x.season))) say("seasons.js", `${s} is listed twice`);
  if (programBase && !/^\d{4}-\d{2}$/.test(programBase.through || "")) say("seasons.js", "programBase.through must be a season like 2018-19");
  const total = programRecord();
  if (programBase && !programBase.source) say("seasons.js", "programBase has no source. Name who prints that total, or set programBase to null: a total with no source is shown as one small line, never in big type");
  if (programBase && total.missing.length) say("seasons.js", `no record for ${some(total.missing)} after programBase, so the total is one small line and stays out of the big type, the ticker and the milestones`);
  for (const [season, d] of [[lastSeason && lastSeason.season, lastSeason], ...Object.entries(seasonDetail)]) {
    if (!d || !(d.games || []).length) continue;
    const added = recText(recordOf(d.games)), row = record(rowOf(season));
    if (row && added !== row) say("seasons.js", `${season}: the games add up to ${added}, the season says ${row}. The page shows ${row} and says how many games it knows`);
  }
  const base = headCoach && headCoach.careerBase;
  if (base && num(base.w) && !base.source) say("coaches.js", "careerBase has no source, so no career number, bar or count up shows. Name who prints that total. A total you added up yourself is not one: write null");
  else if (base && !/^\d{4}-\d{2}$/.test(base.through || "")) say("coaches.js", "careerBase.through must be a season like 2025-26");
  else if (base && base.through >= site.season) say("coaches.js", `careerBase runs into ${site.season}, so no new final counts. Take this season's games out and write the last full season in through`);
  else if (base && !coachRecord()) say("coaches.js", `a season of ${headCoach.name} after ${base.through} has no record in seasons.js, so no career total shows`);
  else if (base && seasonsInOrder.length) for (let y = Number(base.through.slice(0, 4)) + 1; y < Number(site.season.slice(0, 4)); y++) {
    const s = `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
    if (!rowOf(s)) say("coaches.js", `careerBase stops at ${base.through} and seasons.js has no ${s}, so the career total misses that season`);
  }
  for (const c of coachHistory) if (num(c.w) && !c.source) say("coaches.js", `${c.name}: ${recText(c)} in coachHistory has no source, so it is not shown. Name who prints it, or take w and l out: a sum of seasons is not a coach's printed record`);
  for (const s of (headCoach && headCoach.stops) || []) if (!s.here && num(s.w) && !s.source) say("coaches.js", `${s.school}: the record in stops has no source, so it is not shown`);
  for (const c of coachHistory) {
    const own = seasonsInOrder.filter((s) => s.coach === c.name);
    if (num(c.w) && num(c.l) && own.length && own.every((s) => record(s))) {
      const sum = recText(own.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l, t: a.t + (s.t || 0) }), { w: 0, l: 0, t: 0 }));
      if (sum !== recText(c)) say("coaches.js", `${c.name}: ${recText(c)} in coachHistory, ${sum} adding up seasons.js`);
    }
  }
  for (const g of playoffsFile.postseason) if (!outcome(g)) say("playoffs.js", `${g.season} ${g.opp}: no score and no won`);
  for (const s of twice(rostersFile.rosters.map((r) => r.season))) say("rosters.js", `${s} is listed twice`);
  for (const m of momentsFile.moments) if (!hasDay(m)) say("moments.js", `"${(m && m.text) || ""}" needs a month and a day`);
  for (const s of twice(rivalryFile.series.map((x) => x.opp))) say("rivalry.js", `${s} is listed twice`);
  for (const s of rivalryFile.series) if (!(num(s.w) && num(s.l)) && !s.note && !(s.meetings || []).length) say("rivalry.js", `${s.opp} has no record, no note and no meetings, so it shows nowhere`);
  const counted = rivalryFile.series.filter((s) => num(s.w) && num(s.l) && !s.source && !s.what && !s.first);
  if (counted.length) say("rivalry.js", `${some(counted.map((s) => s.opp))}: a record with no source is your own count. Say in what which games it covers ("Since 2005-06")`);
  for (const t of playoffsFile.postseasonTotals || []) if (!t.source || !t.label) say("playoffs.js", "a row in postseasonTotals needs a label and a source, or it is not shown");
  for (const s of site.social || []) if (s && s.url && s.by && !["program", "school"].includes(s.by)) say("site.js", `social: by is "program" or "school", not "${s.by}"`);

  // Pictures
  for (const s of sets) if ((s.titleKey || s.year || s.level) && !titleOfSet(s)) say("albums.js", `"${s.id}": no ${s.titleKey || `${s.year || ""} ${s.level || ""}`} title in titles.js`);
  for (const s of twice(sets.map((x) => x.id))) say("albums.js", `two sets share the id "${s}"`);
  const single = (p) => (p ? [p] : []);
  const shown = [
    ["albums.js", sets.flatMap((s) => s.photos || [])], ["titles.js", titles.flatMap((t) => t.photos || [])], ["photos.js", [...gallery, ...wall, ...Object.values(figures)]],
    ["players.js", players.flatMap((p) => (p && p.shots) || [])], ["coaches.js", [...single(headCoach && headCoach.wide), ...((headCoach && headCoach.photos) || []), ...staffPhotos]],
    ["history.js", historyFile.eras.flatMap((e) => single(e.photo))], ["moments.js", momentsFile.moments.flatMap((m) => single(m && m.photo))], ["news.js", newsFile.news.flatMap((n) => single(n && n.photo))],
  ];
  for (const [file, list] of shown) for (const p of list) {
    if (!p || !p.src) { say(file, "a photo has no src"); continue; }
    if (!(p.w > 0 && p.h > 0)) say(file, `${p.src} needs w and h`);
    if (!p.alt && !p.caption) say(file, `${p.src} needs an alt`);
    if (p.from === "commons" && !(p.author && p.license && p.url)) say(file, `${p.src} is a Commons photo without author, license and url`);
  }
  const names = new Set([...college, ...pros, ...greats, ...hall, ...(alumniFile.played || []), ...recordsFile.thousand, ...honorsFile.honors].map((p) => p.name));
  for (const [name, p] of Object.entries(portraits)) {
    if (!names.has(name)) say("alumni.js", `the portrait of ${name} matches no name in the alumni lists, the 1,000 point club or the honors`);
    if (p && p.from === "commons" && !(p.author && p.license && p.url)) say("alumni.js", `the portrait of ${name} is a Commons photo without author, license and url`);
  }
  return out;
}
