// POSTSEASON GAMES ON RECORD. Written by _work/convert.py from research/data.json.
// All 23 state finals from titles and runnerUps (the six won from 1989 to 2002 and the three lost in 1994, 1997 and
// 1999 have no opponent or score yet: those rows carry only who won, and no opp); 2026 from the school's
// team page; the rest from the MaxPreps season pages, GreensboroSports.com and the school's milestone list.
// "Playoff game": the source does not name the round. Scores are Greensboro Day first.
export const postseason = [
  { year: 2026, season: "2025-26", comp: "NCISAA", round: "Tournament game", opp: "Grace Christian (Sanford)", us: 68, them: 45, place: "Dillard Gym", date: "2026-02-21", cls: "Class 3A" },
  { year: 2026, season: "2025-26", comp: "NCISAA", round: "Semifinal", opp: "Davidson Day", us: 61, them: 45, place: "Dillard Gym", date: "2026-02-24", cls: "Class 3A" },
  { year: 2026, season: "2025-26", comp: "NCISAA", round: "Final", final: true, opp: "Concord Academy", us: 62, them: 34, place: "Novant Health Fieldhouse, Greensboro", date: "2026-02-27", cls: "Class 3A" },
  { year: 2025, season: "2024-25", comp: "NCISAA", round: "Final", final: true, opp: "Concord Academy", us: 46, them: 39, place: "Providence Day School, Charlotte", date: "2025-02-22", cls: "Class 3A" },
  { year: 2024, season: "2023-24", comp: "NCISAA", round: "Playoff game", opp: "Gaston Christian", us: 58, them: 65, place: "Gaston Christian", date: "2024-02-17" },
  { year: 2023, season: "2022-23", comp: "NCISAA", round: "Final", final: true, opp: "Concord Academy", us: 58, them: 56, place: "Forsyth Country Day School, Lewisville", date: "2023-02-25", cls: "Class 3A" },
  { year: 2022, season: "2021-22", comp: "NCISAA", round: "Final", final: true, opp: "Carmel Christian", us: 66, them: 71, date: "2022-02-26", cls: "Class 4A" },
  { year: 2021, season: "2020-21", comp: "NCISAA", round: "Playoff game", opp: "Cannon School", us: 78, them: 82, date: "2021-02-23" },
  { year: 2020, season: "2019-20", comp: "NCISAA", round: "Playoff game", opp: "Cannon School", us: 64, them: 75, date: "2020-02-21" },
  { year: 2019, season: "2018-19", comp: "NCISAA", round: "Final", final: true, opp: "Christ School", us: 67, them: 53, place: "Ravenscroft School, Raleigh", date: "2019-02-23", cls: "Class 4A" },
  { year: 2018, season: "2017-18", comp: "NCISAA", round: "Final", final: true, opp: "Wesleyan Christian Academy", us: 67, them: 53, place: "Forsyth Country Day School, Lewisville", cls: "Class 3A" },
  { year: 2018, season: "2017-18", comp: "NCISAA", round: "Semifinal", opp: "Christ School", us: 75, them: 60, cls: "Class 3A" },
  { year: 2017, season: "2016-17", comp: "NCISAA", round: "Final", final: true, opp: "Wesleyan Christian Academy", us: 63, them: 60, place: "Charlotte Latin School", date: "2017-02-25", cls: "Class 3A" },
  { year: 2017, season: "2016-17", comp: "DICK'S Nationals", round: "First round", opp: "IMG Academy", us: 59, them: 40, place: "New York", date: "2017-03-30" },
  { year: 2017, season: "2016-17", comp: "DICK'S Nationals", round: "Semifinal", opp: "Montverde Academy", us: 45, them: 72, place: "New York", date: "2017-03-31" },
  { year: 2016, season: "2015-16", comp: "NCISAA", round: "Playoff game", opp: "High Point Christian Academy", us: 50, them: 51, date: "2016-02-19" },
  { year: 2015, season: "2014-15", comp: "NCISAA", round: "Semifinal", opp: "Providence Day", us: 61, them: 44, place: "Christ School, Arden", cls: "Class 3A" },
  { year: 2015, season: "2014-15", comp: "NCISAA", round: "Final", final: true, opp: "Wesleyan Christian Academy", us: 44, them: 34, place: "Asheville area", date: "2015-02-28", cls: "Class 3A" },
  { year: 2015, season: "2014-15", comp: "DICK'S Nationals", round: "First round", opp: "Montverde Academy", us: 34, them: 50, place: "Christ the King High School, New York", date: "2015-04-02" },
  { year: 2014, season: "2013-14", comp: "NCISAA", round: "Final", final: true, opp: "Wesleyan Christian Academy", us: 46, them: 53, date: "2014-02-22" },
  { year: 2013, season: "2012-13", comp: "NCISAA", round: "Semifinal", opp: "Christ School", us: 66, them: 63 },
  { year: 2013, season: "2012-13", comp: "NCISAA", round: "Final", final: true, opp: "Wesleyan Christian Academy", us: 49, them: 59, date: "2013-02-23" },
  { year: 2012, season: "2011-12", comp: "NCISAA", round: "Final", final: true, opp: "Ravenscroft", us: 52, them: 64, date: "2012-02-25" },
  { year: 2011, season: "2010-11", comp: "NCISAA", round: "Playoff game", opp: "Rabun Gap-Nacoochee", us: 58, them: 72, date: "2011-02-24" },
  { year: 2010, season: "2009-10", comp: "NCISAA", round: "Playoff game", opp: "Forsyth Country Day", us: 63, them: 82, date: "2010-02-25" },
  { year: 2009, season: "2008-09", comp: "NCISAA", round: "Playoff game", opp: "Forsyth Country Day", won: true },
  { year: 2009, season: "2008-09", comp: "NCISAA", round: "Playoff game", opp: "Ravenscroft", us: 45, them: 57, date: "2009-02-27" },
  { year: 2008, season: "2007-08", comp: "NCISAA", round: "Final", final: true, opp: "Christ School", us: 41, them: 50, date: "2008-02-23" },
  { year: 2007, season: "2006-07", comp: "NCISAA", round: "Final", final: true, opp: "Christ School", us: 49, them: 53, date: "2007-02-24" },
  { year: 2006, season: "2005-06", comp: "NCISAA", round: "Final", final: true, opp: "Charlotte Christian", us: 61, them: 53, date: "2006-02-25" },
  { year: 2004, season: "2003-04", comp: "NCISAA", round: "Playoff game", opp: "Forsyth Country Day", us: 61, them: 42, place: "North Raleigh Christian", date: "2004-02-27" },
  { year: 2002, season: "2001-02", comp: "NCISAA", round: "Final", final: true, won: true },
  { year: 2000, season: "1999-00", comp: "NCISAA", round: "Final", final: true, won: true },
  { year: 1999, season: "1998-99", comp: "NCISAA", round: "Final", final: true, won: false },
  { year: 1997, season: "1996-97", comp: "NCISAA", round: "Final", final: true, won: false },
  { year: 1996, season: "1995-96", comp: "NCISAA", round: "Final", final: true, won: true },
  { year: 1995, season: "1994-95", comp: "NCISAA", round: "Final", final: true, won: true },
  { year: 1994, season: "1993-94", comp: "NCISAA", round: "Final", final: true, won: false },
  { year: 1990, season: "1989-90", comp: "NCISAA", round: "Final", final: true, won: true },
  { year: 1989, season: "1988-89", comp: "NCISAA", round: "Final", final: true, won: true },
];

// No source prints a postseason record.
export const postseasonTotals = [];

export const postseasonNote = "All 23 state finals, the 2026 tournament, and the other playoff games that the MaxPreps season pages, GreensboroSports.com and the school's releases give. Nine of the finals (1989, 1990, 1994, 1995, 1996, 1997, 1999, 2000, 2002) are known only from the school's lists of title and runner-up years: the opponent and the score have not been found. Most earlier rounds are still missing, so this is not every playoff game";
