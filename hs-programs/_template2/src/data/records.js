// RECORD BOOK
// Groups of records. Every row needs a source. Leave a group out when nothing
// is confirmed for it. The page has a search box over every row.
//   label   what the record is: "Points in a game". Leave it out for a top ten list: name
//           the group after the stat ("Career points") and the holder is the title of each row
//   value   the number as printed, short: "1,912", "24-3". Words about it go in note. When no
//           number was printed leave it out: note "School leader, total not published"
//   holder  player or team            when   season, date or years
//   note    optional (opponent, ties)
// A long group shows its first rows and a button for the rest. With more than four
// groups the page also gets a picker.
// PLACEHOLDER rows for a made up program. Replace all of them.

// One line under the record book: where the lists come from and where they stop ("Career and
// season lists run through 2025-26"). "" to drop it.
export const recordsNote = "";

export const records = [
  { group: "Career", rows: [
    { label: "Points", value: "1,912", holder: "Morgan Tester", when: "1984 to 1987" },
    { label: "Rebounds", value: "884", holder: "Quinn Lorem", when: "2023 to 2026" },
    { label: "Assists", value: "512", holder: "Riley Placeholder", when: "2023 to 2026" },
    { label: "Steals", value: "241", holder: "Taylor Proxy", when: "2016 to 2019" },
    { label: "Three pointers made", value: "233", holder: "Jordan Example", when: "2023 to 2026" },
    { label: "Wins as a starter", value: "91", holder: "Taylor Proxy", when: "2016 to 2019" },
  ]},
  { group: "Career points, top five", rows: [
    { value: "1,912", holder: "Morgan Tester", when: "1984 to 1987" },
    { value: "1,640", holder: "Jordan Example", when: "2023 to 2026" },
    { value: "1,533", holder: "Taylor Proxy", when: "2016 to 2019" },
    { value: "1,408", holder: "Casey Fixture", when: "1999 to 2002" },
    { value: "1,287", holder: "Alex Specimen", when: "1990 to 1993" },
  ]},
  { group: "Single season", rows: [
    { label: "Points", value: "702", holder: "Morgan Tester", when: "1986-87" },
    { label: "Scoring average", value: "26.0", holder: "Morgan Tester", when: "1986-87" },
    { label: "Rebounds", value: "311", holder: "Casey Fixture", when: "2001-02" },
    { label: "Assists", value: "188", holder: "Riley Placeholder", when: "2025-26" },
    { label: "Three pointers made", value: "94", holder: "Jordan Example", when: "2025-26" },
  ]},
  { group: "Single game", rows: [
    { label: "Points", value: "47", holder: "Morgan Tester", when: "Jan. 23, 1987", note: "vs Sample Valley" },
    { label: "Rebounds", value: "24", holder: "Casey Fixture", when: "Dec. 14, 2001", note: "at Demo Academy" },
    { label: "Assists", value: "15", holder: "Riley Placeholder", when: "Feb. 3, 2026", note: "vs Test Valley" },
    { label: "Three pointers made", value: "9", holder: "Jordan Example", when: "Jan. 8, 2026", note: "at Standin North" },
  ]},
  { group: "Team", rows: [
    { label: "Wins in a season", value: "24", holder: "Three teams", when: "1995-96, 2024-25 and 2025-26" },
    { label: "Longest winning streak", value: "22", holder: "1986-87 Zephyrs", when: "1986-87" },
    { label: "Points in a game", value: "108", holder: "Zephyrs", when: "Dec. 28, 1992", note: "vs Proxy Park" },
    { label: "Fewest points allowed", value: "21", holder: "Zephyrs", when: "Jan. 6, 1970", note: "vs Standin North" },
  ]},
];

// 1,000 POINT CLUB, most points first (the page sorts it again to be safe).
//   name, points (null when the total is not published), classOf, note (optional)
// A player who is still on the roster gets the photo and the link to the player page.
// Place numbers show only when every member has a printed total.
//   thousandSub   the line under the title. "" and it reads "The 1,000 point scorers a source
//                 names for <school>". Write "Every ..." only when the school's own list is complete
//   thousandNote  one line under the list: the source, and where the list stops. "" to drop it
export const thousandSub = "";
export const thousandNote = "";
export const thousand = [
  { name: "Morgan Tester", points: 1912, classOf: 1987 },
  { name: "Jordan Example", points: 1640, classOf: 2026 },
  { name: "Taylor Proxy", points: 1533, classOf: 2019 },
  { name: "Casey Fixture", points: 1408, classOf: 2002 },
  { name: "Alex Specimen", points: 1287, classOf: 1993 },
  { name: "Riley Placeholder", points: 1196, classOf: 2026 },
  { name: "Jamie Example", points: 1104, classOf: 2009 },
  { name: "Blake Mockup", points: 1057, classOf: 1974 },
  { name: "Devon Draft", points: null, classOf: 1969, note: "Total not published." },
];

// EVERY SCORER: one row per player per season, when a source keeps such a list.
// Shown on the 1,000 point page under the club, with a season picker and a search
// box ("yours, a parent's, a teammate's"). The average is worked out. Leave [] to drop it.
//   season "1986-87", name, gp (games), pts
export const scorers = [
  { season: "1986-87", name: "Morgan Tester", gp: 27, pts: 702 },
  { season: "1986-87", name: "Arden Sample", gp: 25, pts: 281 },
  { season: "1986-87", name: "Bryce Example", gp: 25, pts: 204 },
  { season: "1986-87", name: "Corey Demo", gp: 22, pts: 97 },
  { season: "1985-86", name: "Morgan Tester", gp: 28, pts: 611 },
  { season: "1985-86", name: "Arden Sample", gp: 28, pts: 188 },
  { season: "1985-86", name: "Dana Mockup", gp: 20, pts: 61 },
];
// Where the list is from and which games it covers. "" to drop it.
export const scorersNote = "Placeholder: from the scorebooks, conference and postseason games included.";
