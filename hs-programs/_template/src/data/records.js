// RECORD BOOK
// Groups of records. Every row needs a source. Leave a group out when nothing
// is confirmed for it. The page has a search box over every row.
//   label   what the record is        value  the number as printed
//   holder  player or team            when   season, date or years
//   note    optional (opponent, ties)
// PLACEHOLDER rows for a made up program. Replace all of them.

export const records = [
  { group: "Career", rows: [
    { label: "Points", value: "1,912", holder: "Morgan Tester", when: "1984 to 1987" },
    { label: "Rebounds", value: "884", holder: "Quinn Lorem", when: "2023 to 2026" },
    { label: "Assists", value: "512", holder: "Riley Placeholder", when: "2023 to 2026" },
    { label: "Steals", value: "241", holder: "Taylor Proxy", when: "2016 to 2019" },
    { label: "Three pointers made", value: "233", holder: "Jordan Example", when: "2023 to 2026" },
    { label: "Wins as a starter", value: "91", holder: "Taylor Proxy", when: "2016 to 2019" },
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
    { label: "Assists", value: "15", holder: "Riley Placeholder", when: "Feb. 3, 2026", note: "vs Filler Tech" },
    { label: "Three pointers made", value: "9", holder: "Jordan Example", when: "Jan. 9, 2026", note: "vs Lorem Ridge" },
  ]},
  { group: "Team", rows: [
    { label: "Wins in a season", value: "27", holder: "2018-19 Hawks", when: "2018-19" },
    { label: "Longest winning streak", value: "22", holder: "1986-87 Hawks", when: "1986-87" },
    { label: "Points in a game", value: "108", holder: "Hawks", when: "Dec. 28, 1992", note: "vs Proxy Park" },
    { label: "Fewest points allowed", value: "21", holder: "Hawks", when: "Jan. 6, 1970", note: "vs Standin North" },
  ]},
];

// 1,000 POINT CLUB, most points first (the page sorts it again to be safe).
// points may be null when the total is not published: the row then shows the name only.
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
