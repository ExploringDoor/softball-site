// RECORD BOOK
// Source: "Devon Prep Basketball Record Book, Updated July 6th, 2026", the
// school's own Google Doc linked from dpathletics.org/records. It lists the top
// three in seven career categories, the 1,000 point list, All-State, All-PCL and
// coach awards. It has no single game or single season records, so the site has none.
//   label   the player      value  the number as printed
//   holder  the rank        when   class year, where the book gives one

const top3 = (group, rows) => ({ group, rows: rows.map(([label, value, when], i) => ({ label, value, holder: ["First", "Second", "Third"][i] + " all time", when: when ? "class of " + when : "" })) });
const picks = (group, rows) => ({ group, rows: rows.map(([label, value, holder, when]) => ({ label, value, holder, when })) });

export const records = [
  top3("Career points", [["IV Pettit", "1,437", 2022], ["Chris Turner", "1,293", 1996], ["Jeff Hughes", "1,135", 2010]]),
  top3("Career assists", [["Shane Doyle", "351", 2025], ["Ryan Pauley", "337", ""], ["Jeff Hughes", "316", 2010]]),
  top3("Career rebounds", [["Duncan Becker", "645", ""], ["Michael Jordan", "620", 1990], ["Michael Troy", "612", ""]]),
  top3("Career three pointers", [["Jeff Hughes", "165", 2010], ["Chris Turner", "128", 1996], ["Ryan Pauley", "125", ""]]),
  top3("Career steals", [["Shane Doyle", "186", 2025], ["Lucas Orchard", "160", 2023], ["Ty Mishock", "97", 2024]]),
  top3("Career field goals made", [["Jeff Hughes", "485", 2010], ["Chris Turner", "439", 1996], ["Zane Conlon", "425", 2025]]),
  top3("Career free throws made", [["Chris Turner", "287", 1996], ["Nick Desanto", "241", ""], ["Bob Alejnikov", "235", ""]]),
  picks("All-State", [
    ["Jaden Craft", "2nd", "Class 4A second team", "2025-26"],
    ["Cooper Fairlamb", "3rd", "Class 4A third team", "2025-26"],
    ["Zane Conlon", "POY", "Class 4A Player of the Year", "2024-25"],
    ["Reece Craft", "1st", "Class 4A first team", "2024-25"],
    ["Mason Thear", "3rd", "Class 4A third team", "2024-25"],
    ["Zane Conlon", "1st", "Class 3A first team", "2023-24"],
    ["Reece Craft", "3rd", "Class 3A third team", "2023-24"],
    ["Jacen Holloway", "2nd", "Class 3A second team", "2022-23"],
    ["Lucas Orchard", "3rd", "Class 3A third team", "2022-23"],
    ["IV Pettit", "1st", "Class 3A first team", "2021-22"],
    ["Lucas Orchard", "2nd", "Class 3A second team", "2021-22"],
    ["Jacen Holloway", "3rd", "Class 3A third team", "2021-22"],
  ]),
  picks("All-PCL", [
    ["Zane Conlon", "1st", "First team", "2024-25"],
    ["Reece Craft", "2nd", "Second team", "2024-25"],
    ["Mason Thear", "3rd", "Third team", "2024-25"],
    ["Zane Conlon", "2nd", "Second team", "2023-24"],
    ["Jacen Holloway", "2nd", "Second team", "2022-23"],
    ["Lucas Orchard", "3rd", "Third team", "2022-23"],
    ["Lucas Orchard", "2nd", "Second team", "2021-22"],
    ["IV Pettit", "3rd", "Third team", "2021-22"],
    ["IV Pettit", "1st", "First team", "2020-21"],
  ]),
  picks("Coach awards", [
    ["Jason Fisher", "COY", "Class 4A Coach of the Year", "2025-26"],
    ["Jason Fisher", "COY", "Class 4A Coach of the Year", "2024-25"],
    ["Jason Fisher", "COY", "Class 3A Coach of the Year", "2023-24"],
    ["Jason Fisher", "COY", "Class 3A Coach of the Year", "2021-22"],
    ["Jason Fisher", "COY", "PCL Coach of the Year", "2020-21"],
  ]),
];

// One line under the record book saying where it came from.
export const recordsSource = "From the school's own record book, updated July 6, 2026. The school calls its record books a work in progress: single game and single season records have not been published.";

// 1,000 POINT CLUB: the seven names on the school's list, with the year each
// reached 1,000. Totals are published only for the three on the career points list.
export const thousand = [
  { name: "IV Pettit", points: 1437, classOf: 2022, note: "Reached 1,000 in 2021. Total as listed in the school record book" },
  { name: "Chris Turner", points: 1293, classOf: 1996, note: "Reached 1,000 in 1996" },
  { name: "Jeff Hughes", points: 1135, classOf: 2010, note: "Reached 1,000 in 2010" },
  { name: "Zane Conlon", points: null, classOf: 2025, note: "Reached 1,000 in 2025. Total not published" },
  { name: "Mark Semerjian", points: null, classOf: null, note: "Reached 1,000 in 1990. Total not published" },
  { name: "Michael Jordan", points: null, classOf: 1990, note: "Reached 1,000 in 1990. Total not published" },
  { name: "Joe Donahue", points: null, classOf: null, note: "Reached 1,000 in 1966, the first on the list. Total not published" },
];
