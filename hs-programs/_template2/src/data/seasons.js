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
// PLACEHOLDER rows for a made up program. Replace all of them.

export const seasons = [
  { season: "1961-62", w: null, l: null, coach: "Walt Placeholder", league: "", finish: "", postseason: "" },
  { season: "1962-63", w: null, l: null, coach: "Walt Placeholder", league: "", finish: "", postseason: "" },
  { season: "1963-64", w: null, l: null, coach: "Walt Placeholder", league: "", finish: "", postseason: "" },
  { season: "1964-65", w: 11, l: 7, coach: "Walt Placeholder", league: "6-4", finish: "", postseason: "District quarterfinal" },
  { season: "1965-66", w: 11, l: 10, coach: "Walt Placeholder", league: "5-5", finish: "", postseason: "" },
  { season: "1966-67", w: 14, l: 7, coach: "Walt Placeholder", league: "7-3", finish: "", postseason: "District first round" },
  { season: "1967-68", w: 15, l: 4, coach: "Walt Placeholder", league: "9-1", finish: "Conference champions", postseason: "District semifinal" },
  { season: "1968-69", w: 15, l: 3, coach: "Walt Placeholder", league: "9-1", finish: "Conference and district champions", postseason: "State second round" },
  { season: "1969-70", w: 12, l: 8, coach: "Walt Placeholder", league: "6-4", finish: "", postseason: "District quarterfinal" },
  { season: "1970-71", w: 8, l: 12, coach: "Walt Placeholder", league: "4-6", finish: "", postseason: "" },
  { season: "1971-72", w: 13, l: 8, coach: "Walt Placeholder", league: "6-4", finish: "", postseason: "", note: "14-9 per the yearbook" },
  { season: "1972-73", w: 11, l: 7, coach: "Walt Placeholder", league: "6-4", finish: "", postseason: "District first round" },
  { season: "1973-74", w: 16, l: 5, coach: "Walt Placeholder", league: "9-1", finish: "Conference champions", postseason: "District quarterfinal" },
  { season: "1974-75", w: 12, l: 8, coach: "Walt Placeholder", league: "6-4", finish: "", postseason: "District first round" },
  { season: "1975-76", w: 15, l: 12, coach: "Walt Placeholder", league: "7-5", finish: "", postseason: "" },
  { season: "1976-77", w: 12, l: 16, coach: "Walt Placeholder", league: "5-7", finish: "", postseason: "" },
  { season: "1977-78", w: 14, l: 14, coach: "Walt Placeholder", league: "6-6", finish: "", postseason: "" },
  { season: "1978-79", w: 18, l: 9, coach: "Walt Placeholder", league: "8-4", finish: "", postseason: "" },
  { season: "1979-80", w: 15, l: 12, coach: "Ray Example", league: "7-5", finish: "", postseason: "District quarterfinal" },
  { season: "1980-81", w: 17, l: 11, coach: "Ray Example", league: "7-5", finish: "", postseason: "" },
  { season: "1981-82", w: 11, l: 18, coach: "Ray Example", league: "5-7", finish: "", postseason: "" },
  { season: "1982-83", w: 20, l: 7, coach: "Ray Example", league: "10-2", finish: "Conference champions", postseason: "District final" },
  { season: "1983-84", w: 14, l: 12, coach: "Ray Example", league: "6-6", finish: "", postseason: "" },
  { season: "1984-85", w: 12, l: 15, coach: "Ray Example", league: "5-7", finish: "", postseason: "" },
  { season: "1985-86", w: 22, l: 6, coach: "Ray Example", league: "10-2", finish: "Conference champions", postseason: "District final" },
  { season: "1986-87", w: 22, l: 3, coach: "Ray Example", league: "12-0", finish: "Conference, district and state champions", postseason: "Won the state final" },
  { season: "1987-88", w: 22, l: 6, coach: "Ray Example", league: "10-2", finish: "Conference and district champions", postseason: "State second round" },
  { season: "1988-89", w: 16, l: 8, coach: "Ray Example", league: "8-4", finish: "", postseason: "" },
  { season: "1989-90", w: 15, l: 9, coach: "Ray Example", league: "8-4", finish: "", postseason: "District first round" },
  { season: "1990-91", w: 17, l: 10, coach: "Ray Example", league: "8-4", finish: "", postseason: "" },
  { season: "1991-92", w: 17, l: 10, coach: "Ray Example", league: "8-4", finish: "", postseason: "" },
  { season: "1992-93", w: 22, l: 3, coach: "Ray Example", league: "12-0", finish: "Conference champions", postseason: "District semifinal" },
  { season: "1993-94", w: 17, l: 9, coach: "Ray Example", league: "8-4", finish: "", postseason: "District quarterfinal" },
  { season: "1994-95", w: 19, l: 9, coach: "Ray Example", league: "8-4", finish: "", postseason: "District quarterfinal" },
  { season: "1995-96", w: 24, l: 5, coach: "Ray Example", league: "11-1", finish: "Conference champions", postseason: "District quarterfinal" },
  { season: "1996-97", w: 15, l: 10, coach: "Ray Example", league: "7-5", finish: "", postseason: "" },
  { season: "1997-98", w: 16, l: 12, coach: "Ray Example", league: "7-5", finish: "", postseason: "" },
  { season: "1998-99", w: 16, l: 8, coach: "Dana Standin", league: "8-4", finish: "", postseason: "District quarterfinal" },
  { season: "1999-00", w: 15, l: 10, coach: "Dana Standin", league: "7-5", finish: "", postseason: "District first round" },
  { season: "2000-01", w: 20, l: 4, coach: "Dana Standin", league: "11-1", finish: "Conference champions", postseason: "District final" },
  { season: "2001-02", w: 21, l: 4, coach: "Dana Standin", league: "11-1", finish: "Conference and district champions", postseason: "State semifinal" },
  { season: "2002-03", w: 15, l: 14, coach: "Dana Standin", league: "6-6", finish: "", postseason: "" },
  { season: "2003-04", w: 19, l: 9, coach: "Dana Standin", league: "8-4", finish: "", postseason: "District quarterfinal" },
  { season: "2004-05", w: 17, l: 11, coach: "Dana Standin", league: "7-5", finish: "", postseason: "District first round" },
  { season: "2005-06", w: 11, l: 17, coach: "Dana Standin", league: "5-7", finish: "", postseason: "" },
  { season: "2006-07", w: 20, l: 4, coach: "Dana Standin", league: "11-1", finish: "Conference champions", postseason: "District final" },
  { season: "2007-08", w: 14, l: 12, coach: "Dana Standin", league: "6-6", finish: "", postseason: "" },
  { season: "2008-09", w: 13, l: 12, coach: "Dana Standin", league: "6-6", finish: "", postseason: "" },
  { season: "2009-10", w: 13, l: 12, coach: "Dana Standin", league: "6-6", finish: "", postseason: "" },
  { season: "2010-11", w: 20, l: 6, coach: "Dana Standin", league: "10-2", finish: "Conference champions", postseason: "District semifinal" },
  { season: "2011-12", w: 16, l: 13, coach: "Dana Standin", league: "7-5", finish: "", postseason: "District first round" },
  { season: "2012-13", w: 15, l: 14, coach: "Dana Standin", league: "6-6", finish: "", postseason: "" },
  { season: "2013-14", w: 16, l: 10, coach: "Dana Standin", league: "7-5", finish: "", postseason: "District quarterfinal" },
  { season: "2014-15", w: 11, l: 16, coach: "Chris Sample", league: "5-7", finish: "", postseason: "" },
  { season: "2015-16", w: 22, l: 6, coach: "Chris Sample", league: "10-2", finish: "Conference champions", postseason: "District final" },
  { season: "2016-17", w: 14, l: 11, coach: "Chris Sample", league: "7-5", finish: "", postseason: "" },
  { season: "2017-18", w: 19, l: 6, coach: "Chris Sample", league: "10-2", finish: "Conference champions", postseason: "District quarterfinal" },
  { season: "2018-19", w: 23, l: 1, coach: "Chris Sample", league: "12-0", finish: "Conference, district and state champions", postseason: "Won the state final" },
  { season: "2019-20", w: 18, l: 10, coach: "Chris Sample", league: "8-4", finish: "", postseason: "" },
  { season: "2020-21", w: 14, l: 11, coach: "Chris Sample", league: "7-5", finish: "", postseason: "District first round" },
  { season: "2021-22", w: 22, l: 5, coach: "Chris Sample", league: "11-1", finish: "Conference champions", postseason: "District semifinal" },
  { season: "2022-23", w: 22, l: 5, coach: "Chris Sample", league: "11-1", finish: "Conference and district champions", postseason: "State second round" },
  { season: "2023-24", w: 15, l: 9, coach: "Chris Sample", league: "8-4", finish: "", postseason: "" },
  { season: "2024-25", w: 24, l: 4, coach: "Chris Sample", league: "11-1", finish: "Conference champions", postseason: "District quarterfinal" },
  { season: "2025-26", w: 24, l: 5, coach: "Chris Sample", league: "11-1", finish: "Conference and district champions", postseason: "State quarterfinal" },
];

// A printed all time record, when a source gives one that reaches further back than
// the rows above. The site then counts from it: this total through the named season,
// plus every known season after it, plus this season's finals.
//   { w: 1046, l: 628, t: 3, through: "2021-22", source: "the league's all time records" }
// source is required: it is what makes the total a printed one. Only a printed total stands in
// big type, in the ticker, in a count up and in a milestone bar, always with the day of the
// latest final it includes. since: 1975 when the printed total starts in that year and not
// with the program ("Wins since 1975", never "All time wins").
// null: the site adds up the rows above and shows that sum as ONE SMALL LINE on the history
// and Every Season pages, labelled as added up here. It is never a big number.
export const programBase = null;

// Game by game detail for older seasons, when a source has it. Each key gets its
// own page at /season-<season> (for example /season-2024-25). The season that
// just ended lives in lastSeason.js and gets the same page.
//   summary  paragraphs, honors [{ who, what }], leaders [{ label, who, value }]: all optional
//   games    date "2024-12-05", opp, site "H" / "A" / "N" (leave it out when unknown), us, them,
//            ot (number of overtimes, optional), top (leading scorer, optional),
//            tag (optional): the league's short name for a league game, the round for a playoff game.
//            Only who won is known: leave us and them out and write won: true or won: false
export const seasonDetail = {
  "2024-25": {
    summary: ["Placeholder summary of the 2024-25 season. Two or three sentences from a source in research/REPORT.md."],
    honors: [],
    games: [
    {date: "2024-12-05", opp: "Demo Academy", site: "H", us: 77, them: 65, tag: "SVC", top: "Jordan Example 22"},
    {date: "2024-12-08", opp: "Filler Tech", site: "A", us: 70, them: 57, tag: "SVC", top: "Avery Standin 25"},
    {date: "2024-12-11", opp: "Sample Valley", site: "H", us: 67, them: 52, tag: "SVC", top: "Avery Standin 27"},
    {date: "2024-12-15", opp: "Mock Heights", site: "A", us: 71, them: 76, top: "Jordan Example 29"},
    {date: "2024-12-19", opp: "Proxy Park", site: "H", us: 70, them: 67, top: "Riley Placeholder 22"},
    {date: "2024-12-23", opp: "Lorem Ridge", site: "A", us: 60, them: 78, tag: "SVC", top: "Riley Placeholder 27"},
    {date: "2024-12-27", opp: "Specimen East", site: "H", us: 67, them: 55, top: "Quinn Lorem 28"},
    {date: "2024-12-31", opp: "Placeholder Prep", site: "A", us: 77, them: 70, top: "Riley Placeholder 15"},
    {date: "2025-01-03", opp: "Test Valley", site: "H", us: 65, them: 56, tag: "SVC", top: "Jordan Example 22"},
    {date: "2025-01-07", opp: "Example Central", site: "A", us: 53, them: 47, top: "Riley Placeholder 16"},
    {date: "2025-01-09", opp: "Ipsum Catholic", site: "H", us: 54, them: 34, top: "Jordan Example 17"},
    {date: "2025-01-11", opp: "Standin North", site: "A", us: 65, them: 52, tag: "SVC", top: "Jordan Example 23"},
    {date: "2025-01-13", opp: "Demo Academy", site: "H", us: 78, them: 69, tag: "SVC", top: "Avery Standin 24"},
    {date: "2025-01-15", opp: "Filler Tech", site: "A", us: 66, them: 48, tag: "SVC", top: "Jordan Example 17"},
    {date: "2025-01-18", opp: "Sample Valley", site: "H", us: 61, them: 72, tag: "SVC", top: "Quinn Lorem 27"},
    {date: "2025-01-21", opp: "Mock Heights", site: "A", us: 54, them: 46, top: "Riley Placeholder 22"},
    {date: "2025-01-23", opp: "Proxy Park", site: "H", us: 59, them: 41, top: "Riley Placeholder 16"},
    {date: "2025-01-27", opp: "Lorem Ridge", site: "A", us: 69, them: 66, ot: 1, tag: "SVC", top: "Avery Standin 16"},
    {date: "2025-01-30", opp: "Specimen East", site: "H", us: 66, them: 52, top: "Avery Standin 22"},
    {date: "2025-02-03", opp: "Placeholder Prep", site: "A", us: 59, them: 50, top: "Avery Standin 14"},
    {date: "2025-02-06", opp: "Test Valley", site: "H", us: 64, them: 45, tag: "SVC", top: "Quinn Lorem 16"},
    {date: "2025-02-09", opp: "Example Central", site: "A", us: 61, them: 58, top: "Riley Placeholder 14"},
    {date: "2025-02-11", opp: "Ipsum Catholic", site: "H", us: 76, them: 60, top: "Jordan Example 21"},
    {date: "2025-02-14", opp: "Standin North", site: "A", us: 55, them: 53, ot: 1, tag: "SVC", top: "Riley Placeholder 27"},
    {date: "2025-02-17", opp: "Demo Academy", site: "H", us: 62, them: 41, tag: "Conference semifinal", top: "Quinn Lorem 29"},
    {date: "2025-02-20", opp: "Filler Tech", site: "H", us: 53, them: 37, tag: "Conference final", top: "Quinn Lorem 22"},
    {date: "2025-02-22", opp: "Sample Valley", site: "N", us: 71, them: 50, tag: "District first round", top: "Jordan Example 20"},
    {date: "2025-02-26", opp: "Mock Heights", site: "N", us: 60, them: 76, tag: "District quarterfinal", top: "Quinn Lorem 19"},
    ],
  },
};
