// EVERY POSTSEASON GAME (optional page, on when this list has anything in it)
// League, section, district and state tournament games in one searchable list. The
// competition names and the filters are built from these rows, so any state association
// works. The big numbers on the page count rows (games, postseasons, finals). The won and
// lost sum of the rows is one small line: a list of games found is rarely every game.
//   year, season   2019, "2018-19"
//   comp           the competition, spelled the same every time: "Conference", "District", "State".
//                  The page puts the one with the most games first
//   round          "First round", "Semifinal", "Final". A round that names its bracket
//                  ("Regional final" in comp "Regional") prints once, not "Regional Regional final"
//   final          true for the game that decided the title
//   opp            opponent, spelled as everywhere else
//   us, them       the score, this program first. ot: 1 for overtime, 2 for double overtime
//   won            true or false, ONLY when the score is not known (leave us and them out)
//   place, date    "State Arena", "2019-03-23" (both optional)
//   cls            classification or bracket: "Class 5A" (optional)
// Leave [] to switch the page off.
// Built from research/data.json by _work/convert.py. comp "State" is the state final, "North
// Non-Public A" the sectional bracket that leads to it. A round is named only where a source names it.

export const postseason = [
  { year: 2026, season: "2025-26", comp: "North Non-Public A", round: "Semifinal", opp: "Seton Hall Prep", us: 47, them: 53, date: "2026-03-05" },
  { year: 2026, season: "2025-26", comp: "North Non-Public A", round: "", opp: "Hudson Catholic", us: 48, them: 38, date: "2026-03-02" },
  { year: 2026, season: "2025-26", comp: "North Non-Public A", round: "", opp: "St. Joseph Regional", us: 71, them: 30, date: "2026-02-26" },
  { year: 2026, season: "2025-26", comp: "Bergen County Jamboree", round: "Quarterfinal", opp: "Tenafly", us: 39, them: 45, place: "Bogota Savings Center, Fairleigh Dickinson", date: "2026-02-08" },
  { year: 2025, season: "2024-25", comp: "North Non-Public A", round: "", opp: "Bergen Catholic", us: 49, them: 58, date: "2025-03-10" },
  { year: 2025, season: "2024-25", comp: "North Non-Public A", round: "", opp: "Hudson Catholic", us: 56, them: 51, date: "2025-03-06" },
  { year: 2025, season: "2024-25", comp: "North Non-Public A", round: "", opp: "Delbarton", us: 70, them: 51, date: "2025-03-03" },
  { year: 2024, season: "2023-24", comp: "State", round: "Final", final: true, opp: "Paul VI", us: 56, them: 29, place: "Jersey Mike's Arena, Rutgers", date: "2024-03-08", cls: "Non-Public A" },
  { year: 2024, season: "2023-24", comp: "North Non-Public A", round: "Final", final: true, opp: "St. Peter's Prep", us: 56, them: 42, date: "2024-03-04" },
  { year: 2024, season: "2023-24", comp: "North Non-Public A", round: "", opp: "St. Joseph Regional", us: 65, them: 36, date: "2024-02-26" },
  { year: 2024, season: "2023-24", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "Ramapo", us: 57, them: 33, place: "Rothman Center, Fairleigh Dickinson", date: "2024-02-18" },
  { year: 2023, season: "2022-23", comp: "North Non-Public A", round: "Semifinal", opp: "Bergen Catholic", won: false },
  { year: 2023, season: "2022-23", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "Bergen Catholic", won: true },
  { year: 2023, season: "2022-23", comp: "Bergen County Jamboree", round: "Semifinal", opp: "St. Joseph Regional", us: 60, them: 43 },
  { year: 2018, season: "2017-18", comp: "Tournament of Champions", round: "Final", final: true, opp: "Roselle Catholic", us: 52, them: 61, date: "2018-03-18" },
  { year: 2018, season: "2017-18", comp: "Tournament of Champions", round: "", opp: "Shawnee", us: 49, them: 39 },
  { year: 2018, season: "2017-18", comp: "State", round: "Final", final: true, opp: "Camden Catholic", us: 61, them: 54, place: "RWJBarnabas Health Arena", date: "2018-03-10", cls: "Non-Public A" },
  { year: 2018, season: "2017-18", comp: "North Non-Public A", round: "Final", final: true, opp: "St. Peter's Prep", us: 60, them: 59, date: "2018-03-08" },
  { year: 2018, season: "2017-18", comp: "North Non-Public A", round: "", opp: "Bergen Catholic", us: 71, them: 48, date: "2018-03-05" },
  { year: 2018, season: "2017-18", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "Bergen Catholic", won: true },
  { year: 2018, season: "2017-18", comp: "Bergen County Jamboree", round: "Semifinal", opp: "Cresskill", us: 79, them: 30 },
  { year: 2017, season: "2016-17", comp: "Tournament of Champions", round: "Final", final: true, opp: "Patrick School", us: 55, them: 69, date: "2017-03-20" },
  { year: 2017, season: "2016-17", comp: "Tournament of Champions", round: "Semifinal", opp: "Linden", us: 65, them: 58 },
  { year: 2017, season: "2016-17", comp: "Tournament of Champions", round: "", opp: "Verona", us: 61, them: 51 },
  { year: 2017, season: "2016-17", comp: "State", round: "Final", final: true, opp: "St. Augustine Prep", us: 69, them: 66, date: "2017-03-11", cls: "Non-Public A" },
  { year: 2017, season: "2016-17", comp: "North Non-Public A", round: "Final", final: true, opp: "Bergen Catholic", us: 60, them: 59, date: "2017-03-07" },
  { year: 2017, season: "2016-17", comp: "North Non-Public A", round: "", opp: "St. Joseph Regional", us: 43, them: 40, date: "2017-03-04" },
  { year: 2017, season: "2016-17", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "Bergen Catholic", won: true },
  { year: 2016, season: "2015-16", comp: "State", round: "Final", final: true, opp: "St. Augustine Prep", us: 50, them: 83, date: "2016-03-13", cls: "Non-Public A" },
  { year: 2016, season: "2015-16", comp: "North Non-Public A", round: "Final", final: true, opp: "Seton Hall Prep", us: 73, them: 53, date: "2016-03-10" },
  { year: 2016, season: "2015-16", comp: "North Non-Public A", round: "", opp: "St. Joseph Regional", us: 69, them: 58, date: "2016-03-07" },
  { year: 2014, season: "2013-14", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "Teaneck", won: false },
  { year: 2007, season: "2006-07", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "Bergen Catholic", won: true },
  { year: 2006, season: "2005-06", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "St. Joseph Regional", us: 60, them: 56, place: "Rothman Center, Fairleigh Dickinson", date: "2006-02-20" },
  { year: 2005, season: "2004-05", comp: "Bergen County Jamboree", round: "Final", final: true, opp: "St. Joseph Regional", won: false },
  { year: 1970, season: "1969-70", comp: "State", round: "Final", final: true, opp: "Christian Brothers Academy", us: 83, them: 71, place: "Convention Hall, Atlantic City", cls: "Parochial A" },
  { year: 1968, season: "1967-68", comp: "State", round: "Final", final: true, opp: "Trenton Cathedral", us: 75, them: 71, place: "Convention Hall, Atlantic City", cls: "Parochial A" },
  { year: 1966, season: "1965-66", comp: "State", round: "Final", final: true, opp: "Christian Brothers Academy", us: 65, them: 58, place: "Convention Hall, Atlantic City", cls: "Parochial A" },
  { year: 1965, season: "1964-65", comp: "State", round: "Final", final: true, opp: "Christian Brothers Academy", won: false, cls: "Parochial A" },
  { year: 1944, season: "1943-44", comp: "State", round: "Final", final: true, opp: "Camden Catholic", won: true, cls: "Non-Public A" },
];

// Nobody prints a postseason record for the program.
export const postseasonTotals = [];
// false: the page does not count "finals played" and "finals won". Here that number would add state
// finals, sectional finals and county tournament finals into one.
export const countFinals = false;

export const postseasonNote = "State finals from the NJSIAA record book. Sectional, Tournament of Champions and county games from the MaxPreps season lists of 2015-16 to 2017-18 and 2023-24 to 2025-26 and from NorthJerseySports.com. Other years are still to be added, and a game with no score is one where only the winner was found";
