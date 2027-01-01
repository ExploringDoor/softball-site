// RECORD BOOK. Written by _work/convert2.py from research/data.json.
// No full record book was found. What is here: the school's own top five scorers (its newsletter of
// April 9, 2025, with Abdou Toure's final total from the SCC's timeline and his college roster page),
// the single game mark, and the team marks the conference, the school and Patch print.
export const recordsNote = "The school has not published a full record book. The top five scorers are the school's own list of April 2025, with Abdou Toure's final total. Team marks are from the Southern Connecticut Conference's standings, the school's newsletters and published stories.";

export const records = [
  { group: "Career points, the top five", rows: [
    {"value": "1,981", "holder": "Abdou Toure", "when": "Class of 2026", "note": "The school record. He passed the 1,354 of Eric Walania, which had stood since 1994, in February 2025"},
    {"value": "1,354", "holder": "Eric Walania", "when": "Class of 1994"},
    {"value": "1,349", "holder": "Connor Raines", "when": "Class of 2019"},
    {"value": "1,344", "holder": "Pete Santos", "when": "Class of 1998"},
    {"value": "1,326", "holder": "Stan MacLachlan", "when": "Class of 1972"},
  ]},
  { group: "Individual", rows: [
    {"label": "Points in a game", "value": "49", "holder": "Abdou Toure", "when": "Feb. 14, 2024", "note": "Against Wilbur Cross on senior night, a 76-65 win. Reported as the single game school record, for the coach to confirm"},
    {"label": "SCC Player of the Year awards", "value": "3", "holder": "Abdou Toure", "when": "2024, 2025, 2026", "note": "Also the SCC tournament Most Outstanding Player all three years"},
  ]},
  { group: "Team", rows: [
    {"label": "Best record", "value": "28-0", "holder": "The 2023-24 Green Knights", "note": "The only unbeaten season found"},
    {"label": "Unbeaten regular season", "value": "20-0", "holder": "The 2016-17 Green Knights", "note": "And the first No. 1 state ranking in program history"},
    {"label": "Straight wins over Connecticut teams", "value": "36", "holder": "Notre Dame", "when": "ended March 16, 2026", "note": "Per Patch, citing GameTimeCT"},
    {"label": "Record against SCC teams", "value": "91-1", "holder": "Notre Dame", "when": "2021-22 through the 2026 SCC final", "note": "As the school printed it in April 2026"},
    {"label": "Straight SCC tournament championships", "value": "5", "holder": "Notre Dame", "when": "2022 to 2026"},
    {"label": "Straight unbeaten division seasons", "value": "5", "holder": "Notre Dame", "when": "2021-22 to 2025-26", "note": "8-0 in the Hammonasset Division each year"},
    {"label": "Final national ranking", "value": "65", "holder": "The 2024-25 Green Knights", "note": "MaxPreps, as the school printed it"},
    {"label": "Crowd at an SCC final", "value": "3,214", "holder": "Notre Dame 73, Fairfield Prep 51", "when": "March 2, 2026", "note": "A sellout at M&T Bank Arena"},
  ]},
  { group: "SCC Players of the Year", rows: [
    {"value": "2026", "holder": "Abdou Toure", "when": "Southern Connecticut Conference"},
    {"value": "2025", "holder": "Abdou Toure", "when": "Southern Connecticut Conference"},
    {"value": "2024", "holder": "Abdou Toure", "when": "Southern Connecticut Conference"},
    {"value": "2023", "holder": "Mekhi Conner", "when": "Southern Connecticut Conference"},
    {"value": "2020", "holder": "Zach Laput", "when": "Southern Connecticut Conference"},
    {"value": "2019", "holder": "Connor Raines", "when": "Southern Connecticut Conference"},
    {"value": "2017", "holder": "Tremont Waters", "when": "Southern Connecticut Conference"},
  ]},
];

// The school's list is a top five, not the whole 1,000 point club.
export const thousandSub = "The five leading scorers on the school's own list. It is a top five: the full list of 1,000 point scorers has not been published.";
export const thousandNote = "From the school's top five scorers board in its newsletter of April 9, 2025. Abdou Toure's total is his final one, 1,981, as the Southern Connecticut Conference and his college roster page print it.";
export const thousand = [
  {"name": "Abdou Toure", "points": 1981, "classOf": 2026, "note": "School record. His 1,000th point came on Dec. 30, 2024"},
  {"name": "Eric Walania", "points": 1354, "classOf": 1994, "note": "The record from 1994 to February 2025"},
  {"name": "Connor Raines", "points": 1349, "classOf": 2019},
  {"name": "Pete Santos", "points": 1344, "classOf": 1998},
  {"name": "Stan MacLachlan", "points": 1326, "classOf": 1972},
];

// No season by season scoring list was found.
export const scorers = [];
export const scorersNote = "";
