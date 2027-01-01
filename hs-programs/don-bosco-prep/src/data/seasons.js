// EVERY SEASON
// One row per season, oldest first, up to LAST season. Never a row for the running season
// (site.season): it is counted from schedule.js. Leave w and l null when the record could not
// be found: the table shows "Record not found" and the season is left out of the
// all time totals. Never guess a record.
//   season      "2025-26"
//   w, l        overall wins and losses (numbers) AS A SOURCE PRINTS THEM, or null. A record you
//               added up yourself from a game list is not a printed record: leave null and say
//               so in note. t: ties, only when there were any
//   coach       head coach that season, spelled the same way as in coaches.js
//   league      league record as text ("11-1") or ""
//   finish      titles won that season in a few words, or ""
//   postseason  how the year ended, or ""
//   note        a few words, no period at the end (optional). When two sources print two
//               records: the better one in w and l, the other here: "14-9 per the yearbook"
// Built from research/data.json by _work/convert.py. Records from 2004-05 on are as MaxPreps prints them.

export const seasons = [
  { season: "1943-44", w: null, l: null, coach: "", league: "", finish: "State champions", postseason: "Beat Camden Catholic in the Non-Public A final" },
  { season: "1964-65", w: null, l: null, coach: "", league: "", finish: "North sectional champions", postseason: "Lost the Parochial A state final to Christian Brothers Academy" },
  { season: "1965-66", w: 25, l: 2, coach: "", league: "", finish: "State and North sectional champions", postseason: "Beat Christian Brothers Academy 65-58 at Convention Hall, Atlantic City", note: "25-2 per Wikipedia" },
  { season: "1967-68", w: null, l: null, coach: "", league: "", finish: "State and North sectional champions", postseason: "Beat Trenton Cathedral 75-71 at Convention Hall, Atlantic City" },
  { season: "1969-70", w: null, l: null, coach: "", league: "", finish: "State and North sectional champions", postseason: "Beat Christian Brothers Academy 83-71 at Convention Hall, Atlantic City" },
  { season: "1972-73", w: null, l: null, coach: "", league: "", finish: "Bergen County Jamboree champions", postseason: "" },
  { season: "1977-78", w: null, l: null, coach: "", league: "", finish: "Bergen County Jamboree champions", postseason: "" },
  { season: "1996-97", w: null, l: null, coach: "Kevin Diverio", league: "", finish: "Bergen County Jamboree champions", postseason: "" },
  { season: "2001-02", w: null, l: null, coach: "Kevin Diverio", league: "", finish: "Bergen County Jamboree champions", postseason: "" },
  { season: "2003-04", w: 25, l: 4, coach: "Kevin Diverio", league: "", finish: "Bergen County Jamboree champions", postseason: "Reached the North Jersey Parochial A final, per Pitt's bio of Tyrell Biggs", note: "25-4 per that bio" },
  { season: "2004-05", w: 17, l: 4, coach: "Kevin Diverio", league: "10-4", finish: "", postseason: "Lost the Bergen County Jamboree final to St. Joseph Regional", note: "17-4 per MaxPreps, 21-4 per Pitt's bio of Tyrell Biggs" },
  { season: "2005-06", w: 24, l: 5, coach: "Kevin Diverio", league: "16-0", finish: "Bergen County Jamboree champions", postseason: "Beat St. Joseph Regional 60-56 in the 50th Jamboree final" },
  { season: "2006-07", w: 21, l: 5, coach: "Kevin Diverio", league: "3-3", finish: "Bergen County Jamboree champions", postseason: "Beat Bergen Catholic in the Jamboree final" },
  { season: "2007-08", w: 26, l: 3, coach: "Kevin Diverio", league: "16-1", finish: "", postseason: "" },
  { season: "2008-09", w: 22, l: 6, coach: "Kevin Diverio", league: "3-0", finish: "", postseason: "" },
  { season: "2009-10", w: 18, l: 10, coach: "Kevin Diverio", league: "8-2", finish: "", postseason: "" },
  { season: "2010-11", w: 15, l: 7, coach: "Kevin Diverio", league: "3-4", finish: "", postseason: "" },
  { season: "2011-12", w: 21, l: 6, coach: "Kevin Diverio", league: "7-1", finish: "", postseason: "" },
  { season: "2012-13", w: 13, l: 9, coach: "Kevin Diverio", league: "5-1", finish: "", postseason: "" },
  { season: "2013-14", w: 21, l: 5, coach: "Kevin Diverio", league: "8-0", finish: "", postseason: "Lost the Bergen County Jamboree final to Teaneck", note: "21-5 per MaxPreps, 24-5 per Butler's bio of Paul Jorgensen, which adds a Big North United title and the North Non-Public A final" },
  { season: "2014-15", w: 21, l: 7, coach: "Kevin Diverio", league: "7-2", finish: "", postseason: "" },
  { season: "2015-16", w: 27, l: 4, coach: "Kevin Diverio", league: "7-1", finish: "North sectional champions", postseason: "Lost the Non-Public A state final 83-50 to St. Augustine Prep" },
  { season: "2016-17", w: 30, l: 2, coach: "Kevin Diverio", league: "8-1", finish: "State, North sectional and Bergen County Jamboree champions", postseason: "Beat St. Augustine Prep 69-66 for the first state title in 47 years. Lost the Tournament of Champions final 69-55 to the Patrick School" },
  { season: "2017-18", w: 29, l: 3, coach: "Kevin Diverio", league: "7-1", finish: "State, North sectional and Bergen County Jamboree champions", postseason: "Beat Camden Catholic 61-54 for a second straight state title. Lost the Tournament of Champions final 61-52 to Roselle Catholic", note: "29-3 per NBA.com and Rutgers, 28-3 per St. John's, 26-3 on MaxPreps, which is missing games" },
  { season: "2018-19", w: 16, l: 8, coach: "Kevin Diverio", league: "6-3", finish: "", postseason: "" },
  { season: "2019-20", w: 17, l: 8, coach: "Kevin Diverio", league: "4-4", finish: "", postseason: "" },
  { season: "2020-21", w: 8, l: 6, coach: "Kevin Diverio", league: "3-0", finish: "", postseason: "No state tournament was held" },
  { season: "2021-22", w: 23, l: 5, coach: "Kevin Diverio", league: "8-1", finish: "", postseason: "" },
  { season: "2022-23", w: 26, l: 3, coach: "Kevin Diverio", league: "8-0", finish: "Bergen County Jamboree champions", postseason: "Lost to Bergen Catholic in the North Non-Public A semifinals", note: "No. 1 in New Jersey in the MaxPreps computer rankings" },
  { season: "2023-24", w: 29, l: 3, coach: "Kevin Diverio", league: "9-0", finish: "State, North sectional and Bergen County Jamboree champions", postseason: "Beat Paul VI 56-29 at Jersey Mike's Arena for the seventh state title", note: "No. 1 in New Jersey in the MaxPreps computer rankings" },
  { season: "2024-25", w: 17, l: 8, coach: "Kevin Diverio", league: "5-3", finish: "", postseason: "Beat Delbarton and Hudson Catholic in the state tournament, then lost 58-49 to Bergen Catholic" },
  { season: "2025-26", w: 15, l: 13, coach: "Kevin Diverio", league: "5-2", finish: "", postseason: "Lost the North Non-Public A semifinal 53-47 at Seton Hall Prep", note: "15-13 per MaxPreps, which has one game without a score. 16-13 per Central Jersey Sports Radio" },
];

// No source prints an all time record for the program, so there is none here.
export const programBase = null;
// false: the sum of the seasons listed is not shown anywhere. Four of these records have a second
// printed version, and every season but two belongs to one coach whose own total is not settled.
export const showSeasonSum = false;

// Game by game detail for older seasons. None found: last season is in lastSeason.js.
export const seasonDetail = {};
