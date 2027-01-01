// EVERY SEASON through 2025-26, oldest first. This season is counted from schedule.js.
// Records as MaxPreps prints them on its season pages, except 2024-25 (27-7 as the school and Cal-Hi Sports print it)
// and 2015-16 (see its note). Written by _work/gen.py from research/data.json; the short words are in that script.
export const seasons = [
  {season: "2006-07", w: 8, l: 6, coach: "", league: "", finish: "", postseason: "", note: "The earliest season on MaxPreps: 14 games"},
  {season: "2007-08", w: 17, l: 9, coach: "", league: "", finish: "", postseason: "Won one CIF-SS playoff game"},
  {season: "2008-09", w: 19, l: 10, coach: "", league: "6-2", finish: "", postseason: "Won two CIF-SS playoff games", note: "Delphic League, 2nd"},
  {season: "2009-10", w: 23, l: 9, coach: "", league: "7-1", finish: "Delphic League champions", postseason: "CIF-SS Division 5A runner-up. State regional", note: "MaxPreps prints 23-9-1"},
  {season: "2010-11", w: 27, l: 6, coach: "Ryan Silver", league: "7-3", finish: "CIF-SS Division 5A champions", postseason: "State Division V regional, two wins", note: "Alpha League, 2nd"},
  {season: "2011-12", w: 14, l: 15, coach: "", league: "1-7", finish: "", postseason: "Won one CIF-SS playoff game", note: "Alpha League, 5th"},
  {season: "2012-13", w: 17, l: 11, coach: "", league: "4-8", finish: "", postseason: "Won one CIF-SS playoff game", note: "Alpha League, 4th"},
  {season: "2013-14", w: 29, l: 4, coach: "Ty Nichols", league: "10-0", finish: "League champions", postseason: "Lost in the state regional, March 18", note: "First on the school's list of nine straight league titles"},
  {season: "2014-15", w: 26, l: 5, coach: "Ty Nichols", league: "10-0", finish: "Gold Coast League, regional and State Division V champions", postseason: "Won the state final 80-55 over University (San Francisco)"},
  {season: "2015-16", w: 26, l: 5, coach: "Ty Nichols", league: "10-0", finish: "Gold Coast League champions", postseason: "CIF-SS Open Division runner-up. State Open regional", note: "MaxPreps prints 26-6: its list holds one game from another year"},
  {season: "2016-17", w: 27, l: 4, coach: "Ty Nichols", league: "7-0", finish: "Gold Coast League champions", postseason: "CIF-SS Open Division, two wins. State Open regional"},
  {season: "2017-18", w: 27, l: 4, coach: "Andre Chevalier", league: "7-0", finish: "Gold Coast League, regional and State Open Division champions", postseason: "CIF-SS Open Division runner-up. Won the state final 75-62 over Sheldon"},
  {season: "2018-19", w: 32, l: 3, coach: "Andre Chevalier", league: "6-0", finish: "Gold Coast League, CIF-SS Open, regional and State Open Division champions", postseason: "Won the state final 76-52 over Sheldon"},
  {season: "2019-20", w: 30, l: 4, coach: "Andre Chevalier", league: "6-0", finish: "Gold Coast League, CIF-SS Open and regional champions", postseason: "The state final against Sheldon was cancelled"},
  {season: "2020-21", w: 16, l: 2, coach: "Andre Chevalier", league: "6-0", finish: "Gold Coast League champions", postseason: "CIF-SS Open Division runner-up. State regional", note: "Played in spring 2021"},
  {season: "2021-22", w: 26, l: 5, coach: "Andre Chevalier", league: "6-0", finish: "Gold Coast League champions", postseason: "CIF-SS Open Division pool play. State Open regional final"},
  {season: "2022-23", w: 23, l: 11, coach: "Andre Chevalier", league: "5-2", finish: "", postseason: "CIF-SS Open Division pool play. State Division I regional final", note: "Mission League, 3rd"},
  {season: "2023-24", w: 26, l: 4, coach: "Andre Chevalier", league: "7-0", finish: "", postseason: "CIF-SS Open Division pool play. State regional", note: "First in the Mission League regular season at 7-0"},
  {season: "2024-25", w: 27, l: 7, coach: "Andre Chevalier", league: "6-1", finish: "Regional and State Division I champions", postseason: "CIF-SS Open Division pool play. Won the state final 58-53 over Lincoln (Stockton)", note: "Mission League, 2nd. MaxPreps prints 28-7: its list holds one game from another year"},
  {season: "2025-26", w: 30, l: 1, coach: "Andre Chevalier", league: "7-0", finish: "Mission League, CIF-SS Open, regional and State Open Division champions", postseason: "Won the state final 78-70 over Salesian", note: "Finished No. 1 in the Rivals rankings, per the school"},
];

// No source prints an all time record, so there is none here: the site shows the sum of the rows as one small line.
export const programBase = null;

// Older seasons game by game: none found beyond last season (lastSeason.js).
export const seasonDetail = {};
