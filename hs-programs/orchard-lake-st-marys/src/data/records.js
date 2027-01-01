// RECORD BOOK: the marks a source prints. The school publishes no record book, so this is not a
// complete one, and the page says so. Sources: the MHSAA record book and box scores, the MHSAA's
// 2025 finals program, MaxPreps, Wikipedia (research/data.json, records and stateFinalBoxes).

export const recordsNote = "The school publishes no record book. These are the marks a source prints: the MHSAA record book, the MHSAA box scores of the 2000 and 2024 state finals, the MHSAA's 2025 finals program, MaxPreps and Wikipedia. Season and game records by category were not found.";

export const records = [
  { group: "Career points", rows: [
    { value: "1,970", holder: "Trey McKenney", when: "2021 to 2025", note: "school record, set on Dec. 28, 2024" },
    { value: "1,688", holder: "Kalin Lucas", when: "to 2007", note: "the record until 2024" },
  ]},
  { group: "In the MHSAA record book", rows: [
    { label: "State championships", value: "5", holder: "St. Mary's", when: "1933, 1978, 1982, 2000, 2024" },
    { label: "State finals played", value: "7", holder: "St. Mary's", when: "1930, 1933, 1978, 1982, 1994, 2000, 2024" },
    { label: "Wins in a season", value: "28", holder: "1999-2000 Eaglets", when: "1999-2000", note: "tied for the most in state history. 28-0 on the MHSAA box score of the final" },
    { label: "Free throws made in a final", value: "14", holder: "Trey McKenney", when: "March 16, 2024", note: "14 of 14 against North Farmington, third most in any final" },
  ]},
  { group: "In a state final", rows: [
    { label: "Points", value: "32", holder: "Trey McKenney", when: "2024", note: "8 of 11 from the field, 14 of 14 at the line" },
    { label: "Points in the 2000 final", value: "25", holder: "Maurice Searight", when: "2000", note: "12 of 15 from the field" },
    { label: "Rebounds", value: "14", holder: "Charles Davis", when: "2000" },
    { label: "Assists", value: "8", holder: "Grant Mason", when: "2000" },
    { label: "Blocks", value: "4", holder: "Jermaine Gonzales", when: "2000" },
    { label: "Free throws made by the team", value: "28", holder: "2023-24 Eaglets", when: "2024", note: "28 of 30" },
  ]},
  { group: "Season marks in print", rows: [
    { label: "Longest winning streak", value: "24", holder: "2023-24 Eaglets", when: "Dec. 21, 2023 to March 16, 2024", note: "per MaxPreps" },
    { label: "Season high, points", value: "39", holder: "Trey McKenney", when: "2024-25", note: "MHSAA finals program. Opponent not printed" },
    { label: "Points this season", value: "34", holder: "Elijah Hines", when: "Dec. 4, 2026", note: "at Redford Thurston, the high among the lines the school's stories print for 2026-27" },
  ]},
  { group: "Operation Friendship", rows: [
    { label: "Detroit Cass Tech", value: "73-41", when: "2024", note: "won" },
    { label: "Detroit Northwestern", value: "73-59", when: "2008", note: "won" },
    { label: "Detroit Redford", value: "81-79", when: "2007", note: "won in overtime" },
    { label: "Detroit Redford", value: "63-66", when: "2006", note: "lost" },
    { label: "Detroit Renaissance", value: "32-61", when: "2004", note: "lost" },
    { label: "Detroit Renaissance", value: "57-54", when: "2000", note: "won" },
    { label: "Detroit King", value: "55-63", when: "1999", note: "lost" },
  ]},
];

// 1,000 POINT CLUB: the two career totals in print.
export const thousandSub = "The two career totals in print for St. Mary's. The school publishes no 1,000 point list.";
export const thousandNote = "Totals as printed on Wikipedia's page for Trey McKenney. The MHSAA dates the record to the win over Toledo Whitmer on December 28, 2024. Other 1,000 point scorers are certain to exist and will be added when the school's list is found.";
export const thousand = [
  { name: "Trey McKenney", points: 1970, classOf: 2025, note: "2021 to 2025" },
  { name: "Kalin Lucas", points: 1688, classOf: 2007 },
];

// No source keeps a list of every scorer by season.
export const scorers = [];
export const scorersNote = "";
