// CHAMPIONSHIPS. Written by _work/convert.py from research/data.json (titles, runnerUps).
// State and conference years are the school's own lists (For the Record page, archive copy of October 19, 2026)
// and were counted: 14 state, 32 conference (25 PACIS through 2017, 7 PTAC from 2019).
// The December holiday invitational is NOT here: those are tournament wins, listed on their own page from
// invitational.js and never added into a count of championships.
//   cls     the NCISAA class, where a source prints it       league  PACIS or PTAC
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "conference", label: "Conference Champions", short: "Conf.", plural: "conference championships", one: "conference championship" },
];

export const titles = [
  { year: 1984, season: "1983-84", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1987, season: "1986-87", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1988, season: "1987-88", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1989, season: "1988-89", level: "state", coach: "Freddy Johnson", note: "Opponent and score of the final not found" },
  { year: 1989, season: "1988-89", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1990, season: "1989-90", level: "state", coach: "Freddy Johnson", note: "Opponent and score of the final not found" },
  { year: 1990, season: "1989-90", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1993, season: "1992-93", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1994, season: "1993-94", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1995, season: "1994-95", level: "state", coach: "Freddy Johnson", note: "Opponent and score of the final not found" },
  { year: 1995, season: "1994-95", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1996, season: "1995-96", level: "state", coach: "Freddy Johnson", note: "Opponent and score of the final not found" },
  { year: 1996, season: "1995-96", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1997, season: "1996-97", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1998, season: "1997-98", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 1999, season: "1998-99", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 2000, season: "1999-00", level: "state", coach: "Freddy Johnson", note: "Opponent and score of the final not found" },
  { year: 2000, season: "1999-00", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 2001, season: "2000-01", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 2002, season: "2001-02", level: "state", coach: "Freddy Johnson", note: "Opponent and score of the final not found" },
  { year: 2002, season: "2001-02", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 2003, season: "2002-03", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 2004, season: "2003-04", level: "conference", coach: "Freddy Johnson", league: "PACIS" },
  { year: 2006, season: "2005-06", level: "state", coach: "Freddy Johnson", record: "33-2", opponent: "Charlotte Christian", score: "61-53", date: "2006-02-25" },
  { year: 2006, season: "2005-06", level: "conference", coach: "Freddy Johnson", record: "33-2", league: "PACIS" },
  { year: 2007, season: "2006-07", level: "conference", coach: "Freddy Johnson", record: "31-2", league: "PACIS" },
  { year: 2008, season: "2007-08", level: "conference", coach: "Freddy Johnson", record: "30-4", league: "PACIS" },
  { year: 2009, season: "2008-09", level: "conference", coach: "Freddy Johnson", record: "28-4", league: "PACIS" },
  { year: 2011, season: "2010-11", level: "conference", coach: "Freddy Johnson", record: "26-7", league: "PACIS" },
  { year: 2014, season: "2013-14", level: "conference", coach: "Freddy Johnson", record: "29-5", league: "PACIS" },
  { year: 2015, season: "2014-15", level: "state", coach: "Freddy Johnson", record: "33-3", cls: "3A", opponent: "Wesleyan Christian Academy", score: "44-34", site: "Asheville area", date: "2015-02-28" },
  { year: 2016, season: "2015-16", level: "conference", coach: "Freddy Johnson", record: "28-5", league: "PACIS" },
  { year: 2017, season: "2016-17", level: "state", coach: "Freddy Johnson", record: "34-4", cls: "3A", opponent: "Wesleyan Christian Academy", score: "63-60", site: "Charlotte Latin School", date: "2017-02-25" },
  { year: 2017, season: "2016-17", level: "conference", coach: "Freddy Johnson", record: "34-4", league: "PACIS" },
  { year: 2018, season: "2017-18", level: "state", coach: "Freddy Johnson", record: "27-7", cls: "3A", opponent: "Wesleyan Christian Academy", score: "67-53", site: "Forsyth Country Day School, Lewisville" },
  { year: 2019, season: "2018-19", level: "state", coach: "Freddy Johnson", record: "30-5", cls: "4A", opponent: "Christ School", score: "67-53", site: "Ravenscroft School, Raleigh", date: "2019-02-23" },
  { year: 2019, season: "2018-19", level: "conference", coach: "Freddy Johnson", record: "30-5", league: "PTAC" },
  { year: 2020, season: "2019-20", level: "conference", coach: "Freddy Johnson", record: "31-5", league: "PTAC" },
  { year: 2021, season: "2020-21", level: "conference", coach: "Freddy Johnson", record: "24-6", league: "PTAC" },
  { year: 2022, season: "2021-22", level: "conference", coach: "Freddy Johnson", record: "32-4", league: "PTAC" },
  { year: 2023, season: "2022-23", level: "state", coach: "Freddy Johnson", record: "30-5", cls: "3A", opponent: "Concord Academy", score: "58-56", site: "Forsyth Country Day School, Lewisville", date: "2023-02-25" },
  { year: 2023, season: "2022-23", level: "conference", coach: "Freddy Johnson", record: "30-5", league: "PTAC" },
  { year: 2025, season: "2024-25", level: "state", coach: "Freddy Johnson", record: "31-5", cls: "3A", opponent: "Concord Academy", score: "46-39", site: "Providence Day School, Charlotte", date: "2025-02-22" },
  { year: 2025, season: "2024-25", level: "conference", coach: "Freddy Johnson", record: "31-5", league: "PTAC" },
  { year: 2026, season: "2025-26", level: "state", coach: "Freddy Johnson", record: "36-2", cls: "3A", opponent: "Concord Academy", score: "62-34", site: "Novant Health Fieldhouse, Greensboro", date: "2026-02-27" },
  { year: 2026, season: "2025-26", level: "conference", coach: "Freddy Johnson", record: "36-2", league: "PTAC" },
];

// State finals played, won and lost. The school prints 23 in its release of March 9, 2026, and the 14 titles above
// with the nine lost finals below give the same number.
export const stateFinals = { n: 23, by: "the school's release of March 9, 2026" };

// State finals lost, and the two trips to the national tournament.
export const deepRuns = [
  { year: 1994, what: "State final", note: "Opponent and score not found" },
  { year: 1997, what: "State final", note: "Opponent and score not found" },
  { year: 1999, what: "State final", note: "Opponent and score not found" },
  { year: 2007, what: "State final", note: "Lost 53-49 to Christ School, Feb. 24, 2007" },
  { year: 2008, what: "State final", note: "Lost 50-41 to Christ School, Feb. 23, 2008" },
  { year: 2012, what: "State final", note: "Lost 64-52 to Ravenscroft, Feb. 25, 2012" },
  { year: 2013, what: "State final", note: "Lost 59-49 to Wesleyan Christian Academy, Feb. 23, 2013" },
  { year: 2014, what: "State final", note: "Lost 53-46 to Wesleyan Christian Academy, Feb. 22, 2014" },
  { year: 2022, what: "State final", note: "Lost 71-66 to Carmel Christian, Feb. 26, 2022" },
  { year: 2015, what: "DICK'S Nationals, New York", note: "The first Greensboro team invited. Lost 50-34 to Montverde Academy, April 2, 2015" },
  { year: 2017, what: "DICK'S Nationals, New York", note: "Beat IMG Academy 59-40 on March 30, then lost 72-45 to Montverde Academy on March 31" },
];
