// RECORD BOOK. Written by _work/convert.py from research/data.json. The program publishes no record
// book of its own: these are the marks the coaches association, the state history site and game
// stories print. "Highest found" rows say so and are not official records. Won and lost totals
// that are our own sums (the all time league record, the postseason records) are not rows here:
// they stand in small type on the Every Season and Every Playoff Game pages.
export const records = [
  { group: "Individual", rows: [
    { label: "Points in a game", value: "47", holder: "Azmar Abdullah", when: "Feb. 12, 2023", note: "vs Classical, an 88-55 win. Ties the 1972 mark" },
    { label: "Points in a game", value: "47", holder: "Frank Bradley", when: "Feb. 8, 1972", note: "vs Cranston East" },
    { label: "Three pointers in a game", value: "10", holder: "Azmar Abdullah", when: "Feb. 12, 2023", note: "On 11 tries, in his 47 point game" },
    { label: "Points in a season", value: "652", holder: "Jamal Gomes", when: "1990-91", note: "Now the head coach" },
    { label: "Points in a state final", value: "31", holder: "Ricky Ledo", when: "March 14, 2009", note: "vs Mount Pleasant. Highest found in the games on record, not a published record" },
    { label: "Points in a state semifinal", value: "38", holder: "Deion Ellis-Cipriano", when: "March 14, 2026", note: "With 12 rebounds vs Central, a 71-68 overtime loss. Highest found, not a published record" },
    { label: "Points in a Division I playoff final", value: "32", holder: "Sebastian Thomas", when: "March 8, 2020", note: "vs North Kingstown, a 58-53 win. Highest found, not a published record" },
  ] },
  { group: "Team", rows: [
    { label: "State championships", value: "21", holder: "Hendricken", when: "1979 to 2023", note: "15 under Jamal Gomes, 3 under Steve Ceseretti, 3 under Ray Pepin" },
    { label: "State finals played", value: "31", holder: "Hendricken", when: "1967 to 2025", note: "20 won on the floor and 11 lost. The 2020 title was declared" },
    { label: "State titles in a row", value: "7", holder: "Hendricken", when: "2004 to 2010", note: "Ties the state record set by Central from 1969 to 1975" },
    { label: "First place finishes in the division", value: "28", holder: "Hendricken", when: "1968 to 2024", note: "Ties for first included. Worked out from the standings" },
    { label: "Unbeaten league seasons", value: "4", holder: "Hendricken", when: "1978-79, 1990-91, 1996-97, 2005-06" },
    { label: "League record across six title years", value: "98-8", holder: "Hendricken", when: "2003-04 to 2008-09", note: "MaxPreps printed the same figure on March 7, 2009" },
    { label: "Points in a game", value: "107", holder: "Hendricken", when: "Feb. 10, 2009", note: "vs Cumberland. The source marks the figure as unofficial" },
    { label: "Points in a postseason game", value: "94", holder: "Hendricken", when: "March 14, 2009", note: "94-76 over Mount Pleasant in the state final" },
  ] },
  { group: "Scoring averages in print", rows: [
    {"value": "24.1", "holder": "Billy Baron", "when": "2008-09", "note": "points a game, with 8.0 rebounds, 6.0 assists"},
    {"value": "23.5", "holder": "Sebastian Thomas", "when": "2019-20", "note": "points a game"},
    {"value": "23", "holder": "T.J. Weeks Jr.", "when": "2017-18", "note": "points a game, with 10.7 rebounds, 2.2 blocks"},
    {"value": "22.8", "holder": "Azmar Abdullah", "when": "2022-23", "note": "points a game, with 3.8 rebounds, 5.6 assists, 1.8 steals"},
    {"value": "18", "holder": "Brendan Degnan", "when": "2007-08", "note": "points a game. Through Feb. 21, 2008"},
    {"value": "18", "holder": "Eze Wali", "when": "2021-22", "note": "points a game, with 5 rebounds"},
    {"value": "17", "holder": "Billy Baron", "when": "2007-08", "note": "points a game. Through Feb. 21, 2008"},
    {"value": "15.8", "holder": "Justin Mazzulla", "when": "2015-16", "note": "points a game, with 10.6 rebounds, 3.0 assists, 2.0 steals, 1.1 blocks. Gatorade release figures. ESPN Boston printed 16 points and 9 rebounds at the end of the season"},
    {"value": "15", "holder": "David Lynch", "when": "2021-22", "note": "points a game, with 7 rebounds"},
    {"value": "14.8", "holder": "James Caldarella", "when": "2024-25", "note": "points a game, with 5.1 rebounds, 5.2 assists"},
    {"value": "14", "holder": "Justin Mazzulla", "when": "2014-15", "note": "points a game. Through Feb. 5, 2015, as a sophomore; team leader"},
    {"value": "12", "holder": "Preston Santos", "when": "2015-16", "note": "points a game, with 7 rebounds"},
    {"value": "10", "holder": "Trevor Lawton", "when": "2015-16", "note": "points a game, with 8 rebounds"},
    {"value": "10", "holder": "Kyle Henseler", "when": "2015-16", "note": "points a game"},
    {"value": "10", "holder": "Dimitri Rosa", "when": "2015-16", "note": "points a game"},
    {"value": "9", "holder": "Nick Manning", "when": "2007-08", "note": "points a game. Through Feb. 21, 2008"},
    {"value": "9", "holder": "Matt Barboza", "when": "2007-08", "note": "points a game. Through Feb. 21, 2008"},
  ] },
];

// 1,000 POINT CLUB: 17 names. Only two totals are printed anywhere, so this is not a ranking.
export const thousand = [
  {"name": "Vic Bertuglio", "classOf": 1977, "points": null},
  {"name": "Bob Reitz", "classOf": 1979, "points": null},
  {"name": "Ray \"Chip\" Venter", "classOf": 1979, "points": null},
  {"name": "Tony Fiore", "classOf": 1981, "points": null},
  {"name": "Jamal Gomes", "classOf": 1991, "points": null},
  {"name": "Sean Martin", "points": 1159, "classOf": 1994},
  {"name": "Marc DiFanti", "points": 1053, "classOf": 2001},
  {"name": "Joe Mazzulla", "classOf": 2006, "points": null},
  {"name": "David Rufful", "classOf": 2007, "points": null},
  {"name": "Brendan Degnan", "classOf": 2008, "note": "Reached 1,000 in a 67-45 win over Cranston East in February 2008, when he scored 22. MaxPreps reported it on Feb. 21, 2008. He is not on the RIBCA list.", "points": null},
  {"name": "Billy Baron", "classOf": 2009, "points": null},
  {"name": "Trevor Lawton", "classOf": 2016, "points": null},
  {"name": "Justin Mazzulla", "classOf": 2017, "points": null},
  {"name": "T.J. Weeks Jr.", "classOf": 2018, "points": null},
  {"name": "Eze Wali", "classOf": 2023, "points": null},
  {"name": "Azmar Abdullah", "classOf": 2023, "points": null},
  {"name": "Michael D'Ambra", "classOf": 2027, "note": "Reached 1,000 on Dec. 21, 2026, in an 83-38 win at South Kingstown. He needed 7 and finished with 20. Still playing, so the total is growing.", "points": null},
];

export const scorers = [];
export const scorersNote = "";
