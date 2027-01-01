// RECORD BOOK
// The program publishes no record book, 1,000 point list or career totals on any page that
// could be read. So this page holds the marks that official college bios and game stories
// print, each with where it comes from. None is called a school record unless the row says so.
//   label, value, holder, when, note: see the kit. A row without a value has no number in print.

export const recordsSub = "The marks in print for the Ironmen, each with where it comes from.";
export const recordsNote = "The program publishes no record book. These are the numbers that college bios and game stories print: bests in print, not record claims, unless a row says so. The coach's own book replaces this page.";

export const records = [
  { group: "Career", rows: [
    { label: "Points", holder: "Dylan Harper", when: "Class of 2024", note: "Program scoring leader, per Yardbarker. Total not published" },
    { label: "1,000 points", holder: "Paul Jorgensen", when: "Class of 2014", note: "Per his Butler bio. Total not published" },
  ]},
  { group: "Scoring averages in print", rows: [
    { value: "25.0", holder: "Tyrell Biggs", when: "2004-05", note: "Pitt bio" },
    { value: "24.9", holder: "Dylan Harper", when: "2022-23", note: "Wikipedia. His Rutgers bio prints 23" },
    { value: "22.4", holder: "Dylan Harper", when: "2023-24", note: "Wikipedia" },
    { value: "20.8", holder: "Ron Harper Jr.", when: "2017-18", note: "Rutgers bio" },
    { value: "19", holder: "Marcellus Earlington", when: "2017-18", note: "St. John's bio, with 11 rebounds a game" },
    { value: "18.0", holder: "Tyrell Biggs", when: "2003-04", note: "Pitt bio, with 8.0 rebounds" },
    { value: "17.8", holder: "Paul Jorgensen", when: "2013-14", note: "Butler bio" },
    { value: "17.6", holder: "Paul Jorgensen", when: "2012-13", note: "Butler bio" },
    { value: "17", holder: "JP Skoric", when: "2025-26", note: "Central Jersey Sports Radio" },
    { value: "16.3", holder: "Marcellus Earlington", when: "2016-17", note: "St. John's bio" },
    { value: "15.2", holder: "Dylan Harper", when: "2021-22", note: "Wikipedia" },
    { value: "15", holder: "Brady Loughlin", when: "2024-25", note: "Brown bio" },
  ]},
  { group: "Single games in print", rows: [
    { label: "Points", value: "39", holder: "Tyrell Biggs", note: "Against Eastside, per his Pitt bio. The date is not printed" },
    { label: "Points", value: "38", holder: "Dylan Harper", note: "Against Bergen Catholic in a North Non-Public A semifinal, per his Rutgers bio" },
    { label: "Points in a Tournament of Champions final", value: "31", holder: "Ron Harper Jr.", when: "March 18, 2018", note: "Against Roselle Catholic, per his Rutgers bio" },
    { label: "Points in a state final", value: "26", holder: "Dylan Harper", when: "March 8, 2024", note: "Against Paul VI, with 9 rebounds and 4 assists, per SI.com" },
    { label: "Points in a state final", value: "24", holder: "Marcellus Earlington", note: "With 12 rebounds, per his St. John's bio. The year is not printed" },
    { label: "Points in a Jamboree final", value: "24", holder: "Dylan Harper", when: "Feb. 18, 2024", note: "Against Ramapo, per NorthJerseySports.com" },
  ]},
  { group: "Team", rows: [
    { label: "State championships", value: "7", holder: "Don Bosco Prep", when: "1944 to 2024", note: "The NJSIAA record book" },
    { label: "Most wins in a season since 2004-05", value: "30", holder: "The 2016-17 Ironmen", when: "2016-17", note: "30-2 on MaxPreps" },
    { label: "Retired numbers", value: "2", holder: "No. 24 Ron Harper Jr. and No. 2 Dylan Harper", when: "December 2026" },
  ]},
];

// 1,000 POINT CLUB: the page is switched off. Two names are in print (Paul Jorgensen, 2014, and
// Dylan Harper, 2024), neither with a total, and no list exists. They stand in "Career" above.
export const thousandSub = "";
export const thousandNote = "";
export const thousand = [];
export const scorers = [];
export const scorersNote = "";
