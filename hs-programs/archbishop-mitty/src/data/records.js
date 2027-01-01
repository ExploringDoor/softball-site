// RECORD BOOK. The school publishes none. These are the marks a source prints, each with who prints it.
// label, value, holder, when, note. A row without a value has no published number.

export const recordsNote = "The school publishes no record book and no list of 1,000 point scorers, so these are the marks found in print: Stanford and Cal-Hi Sports for the careers, the WCAL records book, the Central Coast Section's history page and the school's own news. The full book is in the program's files.";

export const records = [
  { group: "1,000 point scorers in print", rows: [
    { value: "2,127", holder: "Haley Jones", when: "Class of 2019", note: "the school record, per Stanford" },
    { value: "1,892", holder: "McKenna Woliczko", when: "Class of 2026", note: "per Cal-Hi Sports" },
    { value: "1,000+", holder: "Morgan Cheli", when: "Class of 2024", note: "1,000th point on January 12, 2024. Total not published" },
    { value: "1,000+", holder: "Ze'Ni Patterson", when: "Class of 2027", note: "1,000th point on January 31, 2026. Total not published" },
  ]},
  { group: "Careers", rows: [
    { label: "Points", value: "2,127", holder: "Haley Jones", when: "Class of 2019", note: "116 games, per Stanford. Kerri Walsh '96 had held the record for 23 years" },
    { label: "Field goal percentage", value: ".638", holder: "Haley Jones", when: "Class of 2019", note: "first in school history when she graduated, per Stanford" },
    { label: "Rebounds", value: "1,046", holder: "Haley Jones", when: "Class of 2019", note: "fourth in school history when she graduated, per Stanford" },
    { label: "Scoring average", value: "21.3", holder: "McKenna Woliczko", when: "Class of 2026", note: "with 9.4 rebounds a game and 63.7 percent shooting, per Cal-Hi Sports" },
  ]},
  { group: "The team", rows: [
    { label: "Section titles", value: "34", holder: "Monarchs", when: "1985 to 2026", note: "the state record for a women's program, per Cal-Hi Sports" },
    { label: "State finals played", value: "17", holder: "Monarchs", when: "1994 to 2026", note: "the state record, per Cal-Hi Sports" },
    { label: "Open Division section titles", value: "11", holder: "Monarchs", when: "2013 to 2026" },
    { label: "Section titles in a row", value: "9", holder: "Monarchs", when: "1993 to 2001" },
    { label: "League wins in a row", value: "101", holder: "Monarchs", when: "through February 11, 2025", note: "the last count the school printed. No league game has been lost since" },
    { label: "Wins in a row in one season", value: "31", holder: "Monarchs", when: "1998-99", note: "31-0, one of three unbeaten seasons in the section through 2000" },
    { label: "Points in a section playoff game", value: "104", holder: "Monarchs", when: "2001", note: "104-41 over Live Oak" },
  ]},
  { group: "WCAL records held by Monarchs", rows: [
    { label: "Points in a season", value: "293", holder: "Haley Jones", when: "2019" },
    { label: "Scoring average", value: "29.3", holder: "Haley Jones", when: "2019" },
    { label: "Points in a game", value: "43", holder: "Haley Jones", when: "2019" },
    { label: "Field goals in a game", value: "15", holder: "Haley Jones", when: "2019" },
    { label: "Three pointers in a game", value: "6", holder: "Kassandra McCalister", when: "2006" },
  ]},
  { group: "WCAL team records held by Mitty", rows: [
    { label: "Points in a season", value: "803", holder: "Monarchs", when: "2018" },
    { label: "Fewest points allowed in a season", value: "397", holder: "Monarchs", when: "2019" },
    { label: "Points in a game", value: "105", holder: "Monarchs", when: "2018" },
    { label: "Field goals in a game", value: "40", holder: "Monarchs", when: "2018" },
    { label: "Free throws made in a game", value: "25", holder: "Monarchs", when: "2003" },
    { label: "Points in the league playoffs", value: "173", holder: "Monarchs", when: "2003", note: "three games" },
  ]},
  { group: "Title game performances", rows: [
    { label: "24 points, 14 rebounds, 8 steals, 7 blocks", holder: "Kerri Walsh", when: "March 4, 1995", note: "section final, 71-26 over Burlingame" },
    { label: "31 points, 10 rebounds, 4 blocks", holder: "McKenna Woliczko", when: "February 23, 2024", note: "section final, 84-44 over St. Ignatius" },
    { label: "27 points on 13 of 15 shooting", holder: "McKenna Woliczko", when: "February 27, 2026", note: "section final, 90-31 over Archbishop Riordan" },
    { label: "27 points, 10 rebounds", holder: "Kerri Walsh", when: "March 5, 1994", note: "section final, 61-55 over Harbor" },
    { label: "26 points, 9 rebounds", holder: "Haley Jones", when: "February 22, 2019", note: "section final, 72-51 over Pinewood" },
    { label: "26 points", holder: "Rometra Craig", when: "March 3, 2000", note: "section final, 52-38 over St. Ignatius" },
    { label: "25 points, 8 rebounds", holder: "Kelli Hayes", when: "March 2, 2012", note: "section final, 49-48 over St. Ignatius" },
    { label: "25 points", holder: "Kassandra McCalister", when: "March 3, 2006", note: "section final, 73-35 over Westmoor" },
    { label: "22 points", holder: "Kathy Stahl", when: "March 1, 1991", note: "section final, 51-50 over Monta Vista" },
    { label: "21 points, 10 rebounds", holder: "Hunter Hernandez", when: "February 22, 2019", note: "section final, 72-51 over Pinewood" },
    { label: "13 points, 17 rebounds", holder: "Katie Springs", when: "February 28, 2020", note: "section final, 76-44 over Pinewood" },
    { label: "15 points, 9 steals, 6 assists", holder: "Melissa Glazebrook", when: "March 6, 1998", note: "section final, 59-43 over Presentation" },
  ]},
  { group: "Big games", rows: [
    { label: "38 points", holder: "McKenna Woliczko", when: "December 19, 2024", note: "her career high, 83-77 in overtime over Clackamas at the Nike Tournament of Champions" },
    { label: "34 points, 10 rebounds", holder: "Maliya Hunter", when: "December 6, 2025", note: "76-46 over Rancho Christian" },
    { label: "29 points", holder: "Maliya Hunter", when: "December 22, 2025", note: "58-46 over Bullis at the Nike Tournament of Champions" },
    { label: "28 points, 12 rebounds", holder: "McKenna Woliczko", when: "December 7, 2024", note: "65-40 at La Jolla Country Day" },
    { label: "25 points, 10 rebounds", holder: "McKenna Woliczko", when: "December 21, 2024", note: "59-34 over Ontario Christian for the Nike Tournament of Champions title" },
  ]},
];

// The separate 1,000 point page is switched off: four of the five names a source gives have no total (site.js).
export const thousandSub = "";
export const thousandNote = "";
export const thousand = [];
export const scorers = [];
export const scorersNote = "";
