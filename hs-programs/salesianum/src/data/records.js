// RECORD BOOK. The program publishes no record book. These are the best marks found in the
// sources named in research/REPORT.md section 7, not certified school records, and the page says so.

export const records = [
  { group: "Career", rows: [
    { label: "Points, school leader", value: "1,363", holder: "Dan Stroud", when: "", note: "Named the all time leader in January 2012" },
    { label: "Points, second", value: "1,362", holder: "Mike Thomas", when: "Class of 1974" },
    { label: "Points, third by the totals found", value: "1,335", holder: "Donte DiVincenzo", when: "Class of 2015" },
    { label: "Coaching wins, most found", value: "305", holder: "Mike Gallagher", when: "1988-89 to 2010-11", note: "305-209 in his first 23 of 24 seasons" },
    { label: "Best coaching record, five seasons or more", value: "118-26", holder: "Jim Hagan", when: "1957-58 to 1963-64", note: "A winning share of .819" },
  ]},
  { group: "Single season", rows: [
    { label: "Team wins", value: "22", holder: "The 2013-14 team", when: "2013-14", note: "22-2, state champions" },
    { label: "Points", value: "379", holder: "Donte DiVincenzo", when: "2013-14", note: "15.8 a game" },
    { label: "Points", value: "335", holder: "Brian O'Neill", when: "2013-14", note: "14.6 a game" },
    { label: "Points", value: "328", holder: "Donte DiVincenzo", when: "2012-13", note: "14.9 a game" },
    { label: "Points", value: "236", holder: "Latrell Wright", when: "2025-26", note: "Team leader" },
    { label: "Points a game", value: "22.9", holder: "Donte DiVincenzo", when: "2014-15", note: "With 9.0 rebounds and 4.0 assists" },
    { label: "Points a game", value: "14.9", holder: "Justin Molen", when: "2021-22", note: "With 7.5 rebounds and 2.1 assists" },
    { label: "Rebounds", value: "185", holder: "Brian O'Neill", when: "2013-14", note: "8.0 a game" },
    { label: "Assists", value: "70", holder: "Donte DiVincenzo", when: "2013-14" },
    { label: "Blocks", value: "43", holder: "Donte DiVincenzo", when: "2013-14" },
    { label: "Points in 16 league games", value: "189", holder: "Jerry Bowlus", when: "1942-43", note: "11.8 a game in the Philadelphia Catholic League" },
  ]},
  { group: "Single game", rows: [
    { label: "Points", value: "40", holder: "Stan Rzcyek", when: "Feb. 9, 1920", note: "vs Dover. The school still listed it as the most by one player in 2015" },
    { label: "Points", value: "32", holder: "Brian O'Neill", when: "Jan. 30, 2014", note: "vs St. Elizabeth" },
    { label: "Points", value: "30", holder: "Donte DiVincenzo", when: "March 12, 2015", note: "vs Mount Pleasant, state semifinal" },
    { label: "Points", value: "30", holder: "Brian O'Neill", when: "Feb. 28, 2014", note: "vs Middletown, state tournament" },
    { label: "Points", value: "28", holder: "Donte DiVincenzo", when: "Dec. 28, 2014", note: "vs St. Vincent-St. Mary (OH)" },
    { label: "Points", value: "28", holder: "Justin Molen", when: "Jan. 22, 2022", note: "vs William Penn" },
    { label: "Points", value: "27", holder: "Justin Molen", when: "February 2022", note: "vs Delaware Military" },
    { label: "Points", value: "27", holder: "Donte DiVincenzo", when: "Jan. 20, 2014", note: "vs Constitution (PA)" },
    { label: "Points", value: "25", holder: "Rasheen Caulk", when: "December 2019", note: "vs Bullis (MD)" },
    { label: "Points", value: "24", holder: "Ethan Hinds", when: "March 9, 2021", note: "vs Tatnall, state quarterfinal" },
    { label: "Points", value: "24", holder: "Kareem Thomas", when: "March 7, 2024", note: "vs St. Elizabeth, state semifinal" },
    { label: "Points in a freshman debut", value: "21", holder: "Tariq Ingraham", when: "Dec. 4, 2015", note: "With 17 rebounds" },
    { label: "Points in a quarter", value: "16", holder: "Paul Brown", when: "Feb. 21, 2017", note: "First quarter vs Concord" },
    { label: "Points and rebounds in a state final", value: "23 and 13", holder: "Donte DiVincenzo", when: "March 14, 2015", note: "vs Polytech" },
    { label: "Rebounds", value: "18", holder: "Brian O'Neill", when: "Jan. 28, 2014", note: "vs Sanford" },
    { label: "Three pointers", value: "7", holder: "Brett O'Hara", when: "Feb. 15, 2022", note: "21 points vs St. Elizabeth" },
  ]},
  { group: "Team", rows: [
    { label: "Three pointers in a game", value: "15", holder: "Salesianum", when: "Feb. 15, 2022", note: "vs St. Elizabeth" },
    { label: "Home winning streak", value: "29", holder: "Salesianum", when: "February 2012 to Jan. 23, 2015" },
    { label: "Longest game", value: "5 OT", holder: "Salesianum", when: "Feb. 9, 2018", note: "57-54 at St. Mark's" },
    { label: "Program win counted by the school", value: "1,150", holder: "Salesianum", when: "Jan. 23, 2001", note: "68-39 over Archmere. No later count has been published" },
    { label: "State finals", value: "10", holder: "Salesianum", when: "1975 to 2024", note: "Won in 2014, 2015 and 2023" },
  ]},
];

// 1,000 POINT CLUB. The Dialog counted six Salesianum players with 1,000 points when DiVincenzo got
// there in January 2015. Four of those six are named in the sources, and Latrell Wright joined in 2026.
export const thousand = [
  { name: "Dan Stroud", points: 1363, note: "School scoring leader." },
  { name: "Mike Thomas", points: 1362, classOf: 1974 },
  { name: "Donte DiVincenzo", points: 1335, classOf: 2015, note: "Reached 1,000 on January 13, 2015 against Tatnall, the sixth Salesianum player to do it." },
  { name: "Gene Delle Donne", points: null, classOf: 2005, note: "Total not found." },
  { name: "Latrell Wright", points: null, classOf: 2026, note: "Reached 1,000 on January 31, 2026 against Sanford. The total includes two years at Conrad." },
];

// The club is bigger than this list: the label and the note say so.
export const thousandLabel = "Members named in the sources";
export const thousandSub = "The Sals known to have reached 1,000 career points. The list is not complete yet.";
export const recordsSub = "The best marks found so far, each from a named source.";
export const recordsNote = "The program publishes no record book. These are the best marks found in game stories, yearbooks and league histories, not certified school records. The school would confirm or correct each one.";
export const thousandNote = "The Dialog counted six Salesianum players with 1,000 points when Donte DiVincenzo got there in January 2015, and Latrell Wright reached it in 2026. Four of those first six are named in the sources read for this site. The other two names, two of the totals and anyone who got there between 2015 and 2026 would come from the school.";

export const scorers = [];
export const scorersNote = "";
