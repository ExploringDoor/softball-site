// RECORD BOOK
// Two sources, both the program's own:
// 1. "All Time Statistics", the top ten lists the program posted on its
//    Instagram on June 13, 2025 after updating the stats from the 2024-25 season
//    (_work/ig3/034.jpg and 035.jpg). Rows are in the order the program printed
//    them (the steals list prints 37 above 41). Two names are spelled more than
//    one way on the sheets; the site uses Kaune and Alejnikov.
// 2. "Devon Prep Basketball Record Book, Updated July 6th, 2026", the school's
//    Google Doc linked from dpathletics.org/records: the 1,000 point list,
//    All-State, All-PCL and coach awards. Its seven top threes are the same
//    names and numbers as the top of these lists.
// Neither has single game or single season records, so the site has none.
//   label   the player      value  the number as printed
//   holder  the rank        when   class year, where the book gives one

const ORD = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth"];
const topN = (group, rows) => ({ group, rows: rows.map(([label, value, when], i) => ({ label, value, holder: ORD[i] + " on the list", when: when ? "class of " + when : "" })) });
const top3 = (group, rows) => ({ group, rows: rows.map(([label, value, when], i) => ({ label, value, holder: ["First", "Second", "Third"][i] + " all time", when: when ? "class of " + when : "" })) });
const picks = (group, rows) => ({ group, rows: rows.map(([label, value, holder, when]) => ({ label, value, holder, when })) });

export const records = [
  topN("Career points", [["IV Pettit", "1,437", 2022], ["Chris Turner", "1,293", 1996], ["Jeff Hughes", "1,135", 2010], ["Joe Donahue", "1,072", ""], ["Zane Conlon", "1,066", 2025], ["Mark Semerjian", "1,049", ""], ["Michael Jordan", "1,024", 1990], ["Doug Kaune", "959", ""], ["Lucas Orchard", "929", 2023], ["Bob Alejnikov", "869", ""]]),
  topN("Career rebounds", [["Duncan Becker", "645", ""], ["Michael Jordan", "620", 1990], ["Michael Troy", "612", ""], ["Joe Donahue", "610", ""], ["Zane Conlon", "603", 2025], ["Brian Rieban", "551", ""], ["Mark Malseed", "525", ""], ["Chris Phillips", "505", ""], ["Bill Boffa", "488", ""], ["Bob Alejnikov", "458", ""]]),
  topN("Career assists", [["Shane Doyle", "351", 2025], ["Ryan Pauley", "337", ""], ["Jeff Hughes", "316", 2010], ["Lucas Orchard", "241", 2023], ["Ty Mishock", "239", 2024], ["Jim Donahue", "198", ""], ["Chris Turner", "188", 1996], ["Jim Calabrese", "170", ""], ["Mike Bono", "164", ""], ["Chris McGinn", "161", ""]]),
  topN("Career three pointers", [["Jeff Hughes", "165", 2010], ["Chris Turner", "128", 1996], ["Ryan Pauley", "125", ""], ["Lucas Orchard", "100", 2023], ["Calvin Smith", "99", ""], ["Steve Kohlbrenner", "96", ""], ["John Donahue", "95", ""], ["Tom Ingelsby", "89", ""], ["Ty Mishock", "87", 2024], ["IV Pettit", "85", 2022]]),
  topN("Career steals", [["Shane Doyle", "186", 2025], ["Lucas Orchard", "160", 2023], ["Ty Mishock", "97", 2024], ["Nick Crowe", "92", ""], ["Andrew Shannon", "85", ""], ["Jacen Holloway", "71", 2023], ["Daniel Shannon", "68", ""], ["Allen Cieslak", "37", ""], ["IV Pettit", "41", 2022], ["Fred Rullo", "35", ""]]),
  topN("Career field goals made", [["Jeff Hughes", "485", 2010], ["Chris Turner", "439", 1996], ["Zane Conlon", "425", 2025], ["Mark Semerjian", "416", ""], ["Michael Jordan", "400", 1990], ["Doug Kaune", "354", ""], ["Lucas Orchard", "341", 2023], ["Bill Boffa", "321", ""], ["Bob Alejnikov", "317", ""], ["Mark Malseed", "316", ""]]),
  topN("Career free throws made", [["Chris Turner", "287", 1996], ["Nick Desanto", "241", ""], ["Bob Alejnikov", "235", ""], ["Michael Jordan", "224", 1990], ["Michael Troy", "217", ""], ["Jeff Hughes", "207", 2010], ["Mark Semerjian", "197", ""], ["Chris Phillips", "187", ""], ["Bob Pushaw", "187", ""], ["Nick Meter", "183", ""]]),
  topN("Career free throw attempts", [["Chris Turner", "412", 1996], ["Doug Kaune", "393", ""], ["Chris Phillips", "366", ""], ["Bob Alejnikov", "359", ""], ["Michael Jordan", "341", 1990], ["Michael Troy", "335", ""], ["Bob Pushaw", "310", ""], ["Bill Boffa", "288", ""], ["Jeff Hughes", "283", 2010], ["Mark Semerjian", "275", ""]]),
  topN("Charges taken", [["Eamonn Walsh", "110", ""]]),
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
export const recordsSource = "Career lists are the program's own All Time Statistics top tens, posted in June 2025 after the 2024-25 season and shown in the order posted. Honors are from the school's record book, updated July 6, 2026. Single game and single season records have not been published.";

// 1,000 POINT CLUB: the seven names on the school's list, with the year each
// reached 1,000. Totals are published only for the three on the career points list.
export const thousand = [
  { name: "IV Pettit", points: 1437, classOf: 2022, note: "Reached 1,000 in 2021" },
  { name: "Chris Turner", points: 1293, classOf: 1996, note: "Reached 1,000 in 1996" },
  { name: "Jeff Hughes", points: 1135, classOf: 2010, note: "Reached 1,000 in 2010" },
  { name: "Joe Donahue", points: 1072, classOf: null, note: "Reached 1,000 in 1966, the first on the list" },
  { name: "Zane Conlon", points: 1066, classOf: 2025, note: "Reached 1,000 in 2025" },
  { name: "Mark Semerjian", points: 1049, classOf: null, note: "Reached 1,000 in 1990" },
  { name: "Michael Jordan", points: 1024, classOf: 1990, note: "Reached 1,000 in 1990" },
];
