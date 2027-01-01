// CHAMPIONSHIPS
// State titles are counted on the GHSA champions table: 2010, 2012, 2021.
// Region championships: ONLY the years a published source names (Appen Media for 2017, the AJC for
// 2019 to 2022 and for the 2024 region final). The list may not be complete: a count is never
// shown, so the level is marked minor and listed by year. The 2010, 2011 and 2012 teams won their last
// region tournament game on MaxPreps, but no page that could be read calls them region champions.
// The Beach Ball Classic is an in season tournament: listed, never counted as a championship.
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "region", label: "Region Champions", short: "Region", plural: "region championships", one: "region championship", minor: true },
  { key: "tournament", label: "Beach Ball Classic Champions", short: "Beach Ball", word: "Classic", plural: "Beach Ball Classic titles", one: "Beach Ball Classic title", minor: true },
];

export const titles = [
  { year: 2010, season: "2009-10", level: "state", coach: "David Boyd", record: "29-4", opponent: "Westlake", score: "56-46", site: "Gwinnett Arena", date: "2010-03-12", note: "Class AAAAA. The first state title in school history" },
  { year: 2011, season: "2011-12", level: "tournament", coach: "David Boyd", opponent: "Lone Peak (UT)", score: "70-42", site: "Myrtle Beach, S.C.", date: "2011-12-31", note: "Evan Nolte, 20 points, was the tournament's Most Valuable Player" },
  { year: 2012, season: "2011-12", level: "state", coach: "David Boyd", record: "29-4", opponent: "Savannah", score: "79-67", site: "Gwinnett Arena", date: "2012-03-09", note: "Class AAAAA" },
  { year: 2017, season: "2016-17", level: "region", coach: "Sean Revels", record: "14-14", opponent: "Lambert", score: "81-70", site: "at Milton", note: "Region 5-AAAAAAA" },
  { year: 2019, season: "2018-19", level: "region", coach: "Allen Whitehart", record: "20-8", note: "Region 5-AAAAAAA. The first of four straight" },
  { year: 2020, season: "2019-20", level: "region", coach: "Allen Whitehart", record: "26-5", note: "Region 5-AAAAAAA" },
  { year: 2020, season: "2020-21", level: "tournament", coach: "Allen Whitehart", opponent: "Calvary Christian Academy (FL)", score: "70-57", site: "Myrtle Beach, S.C.", date: "2020-12-31" },
  { year: 2021, season: "2020-21", level: "state", coach: "Allen Whitehart", record: "28-2", opponent: "Berkmar", score: "52-47", site: "Macon Coliseum", date: "2021-03-13", note: "Class AAAAAAA" },
  { year: 2021, season: "2020-21", level: "region", coach: "Allen Whitehart", record: "28-2", note: "Region 5-AAAAAAA. 10-0 in region play" },
  { year: 2022, season: "2021-22", level: "region", coach: "Allen Whitehart", record: "22-8", note: "Region 5-AAAAAAA. A fourth straight region championship, per the AJC. Record per MaxPreps" },
  { year: 2024, season: "2023-24", level: "region", coach: "Allen Whitehart", record: "20-11", opponent: "Lambert", score: "77-46", date: "2024-02-15", note: "Region 6-AAAAAAA" },
];

// One line under the lists on the Championships page.
export const titlesNote = "Region championships are listed for the years a published source names: 2017, 2019, 2020, 2021, 2022 and 2024. Earlier region championships will be added as a source or the program's own records confirm them, so no count is shown.";

// Runs that ended one or two games short, and a tournament final.
export const deepRuns = [
  { year: 2024, what: "State semifinal", note: "Class AAAAAAA. Beat North Gwinnett, Walton and Pebblebrook, then lost to Grayson 57-40 at Georgia State University. 20-11." },
  { year: 2022, what: "State quarterfinal", note: "Class AAAAAAA. Lost at Pebblebrook 65-59. 22-8 per MaxPreps." },
  { year: 2020, what: "State semifinal", note: "Class AAAAAAA. Beat Central Gwinnett, North Cobb and Newton, then lost to Wheeler 59-47 at Buford City Arena. 26-5." },
  { year: 2016, what: "State semifinal", note: "Class AAAAAA. Won 56-54 at Tift County in the second round, then lost to Pebblebrook 77-70 at West Georgia. 23-9." },
  { year: 2011, what: "State runner-up", note: "Class AAAAA. Lost the final to Norcross 59-55 at Gwinnett Arena. 29-3." },
  { year: 2010, what: "City of Palms Classic finalist", note: "Fort Myers, Florida, December 2010. Lost the final to St. Patrick (NJ) 69-67." },
  { year: 2009, what: "State runner-up", note: "Class AAAAA. The program's first state final: lost to Wheeler 73-53 at Gwinnett Arena. 24-8." },
  { year: 1959, what: "State quarterfinal", note: "Class A. Lost to Cass 56-44 at Macon City Auditorium." },
  { year: 1958, what: "State semifinal", note: "Class A. Beat Effingham County 70-64, then lost to Cass 42-29 at Macon City Auditorium." },
];
