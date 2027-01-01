// RECORD BOOK
// No school record book has been published. These are the marks that game lists and news
// stories print. None is a verified school record unless its note says so.
export const recordsNote = "No school record book has been published. These are the marks that game lists and news stories print, each with its source. A mark called the highest found is the highest in the sources read, not a verified school record.";

export const records = [
  { group: "Career", rows: [
    { label: "Points", holder: "Bruce Thornton", when: "2018-19 to 2021-22", note: "School leader, total not published. Per Appen Media, Dec. 17, 2025" },
    { label: "Assists", holder: "Bruce Thornton", when: "2018-19 to 2021-22", note: "School leader, total not published. Per Appen Media, Dec. 17, 2025" },
    { label: "Games started", value: "120", holder: "Bruce Thornton", when: "2018-19 to 2021-22", note: "Every game of his four seasons. Milton went 96-24 in them, per the AJC" },
    { label: "Career points passed as a junior", value: "1,500", holder: "Josh Dixon", when: "2023-24", note: "Per his college signing release, Nov. 15, 2024" },
    { label: "Career points passed as a sophomore", value: "1,000", holder: "Christian Wright", when: "2017-18", note: "Per PrepHoops, June 7, 2018" },
  ]},
  { group: "Single season", rows: [
    { label: "Wins", value: "29", holder: "Three teams", when: "2009-10, 2010-11 and 2011-12" },
    { label: "Best record", value: "28-2", holder: "2020-21 Eagles", when: "", note: "The GHSA season, per the AJC" },
    { label: "Scoring average, highest found", value: "25", holder: "Alex O'Connell", when: "2016-17", note: "Through Jan. 30, 2017, per Patch" },
  ]},
  { group: "Single game", rows: [
    { label: "Points, highest found", value: "49", holder: "Alex O'Connell", when: "Dec. 20, 2016", note: "At St. Francis, per Patch" },
    { label: "Points in a state final, highest found", value: "23", holder: "Shaquille Johnson", when: "March 9, 2012", note: "With 6 rebounds and 3 blocks against Savannah, per GPB" },
    { label: "Points in a state tournament game, highest found", value: "30", holder: "Evan Nolte", when: "March 3, 2012", note: "9 of 11 shooting against North Gwinnett in the quarterfinal, per GPB" },
    { label: "Team points, highest found", value: "112", holder: "Eagles", when: "Jan. 7, 2011", note: "112-47 at North Forsyth, per MaxPreps" },
    { label: "Winning margin, largest found", value: "65", holder: "Eagles", when: "twice", note: "112-47 at North Forsyth on Jan. 7, 2011 and 76-11 at North Forsyth on Jan. 6, 2012, per MaxPreps" },
  ]},
  { group: "Streaks", rows: [
    { label: "Wins in a row", value: "26", holder: "2020-21 Eagles", when: "", note: "Per Sandy's Spiel" },
    { label: "Wins in a row to finish a season", holder: "2011-12 Eagles", when: "Dec. 16, 2011 to March 9, 2012", note: "24 straight on the MaxPreps game list, the last of them the state final" },
    { label: "Wins in a row", value: "19", holder: "2010-11 Eagles", when: "", note: "Ended in the state final, per the AJC" },
    { label: "State finals in a row", value: "4", holder: "Eagles", when: "2009 to 2012", note: "All at Gwinnett Arena" },
    { label: "Region championships in a row", value: "4", holder: "Eagles", when: "2019 to 2022", note: "Per the AJC" },
  ]},
];

// No 1,000 point list is published. The page is switched off (site.js) and the few names a
// source ties to a point total are in the Career group above.
export const thousandSub = "";
export const thousandNote = "";
export const thousand = [];

export const scorers = [];
export const scorersNote = "";
