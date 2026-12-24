// ALUMNI. College status and the latest game for each player were read from
// ESPN game logs and college box scores on Dec. 24, 2026 (research/REPORT.md,
// section 7). url opens the page the line was read from.
//   pts, reb, ast, min   the numbers in that game
//   opp, res             opponent and final score of that game
//   path                 earlier colleges, when she has changed schools
//   honor                one college honor a named source states
//   photo                her official roster headshot, only where the college's
//                        roster page names her with Westtown as her last school
//                        and the image host's robots.txt allows the download.
//                        photoFrom is that roster page. No photo: initials show.

export const alumniAsOf = "2026-12-24";

const ESPN = "https://www.espn.com/womens-college-basketball/player/gamelog/_/id/";

export const college = [
  { name: "Kaylene Smikle", photo: "/photos/alumni/smikle.jpg", photoFrom: "https://utsports.com/sports/womens-basketball/roster", classOf: 2022, school: "Tennessee", level: "NCAA Division I", pos: "G", year: "Sr.",
    line: "20 points, 8 rebounds, 8 assists vs Morehead State", lineDate: "2026-12-21", pts: 20, reb: 8, ast: 8, min: 22, opp: "Morehead State", res: "W 127-55",
    season: "20.2 points, 5.4 rebounds, 2.6 assists per game", ppg: 20.2, path: "Rutgers, then Maryland",
    honor: "All-Big Ten first team, 2024-25. Scored her 1,000th college point Dec. 19, 2024", url: ESPN + "4618080" },
  { name: "Zahra King", photo: "/photos/alumni/king.jpg", photoFrom: "https://smumustangs.com/sports/womens-basketball/roster", classOf: 2024, school: "SMU", level: "NCAA Division I", pos: "G", year: "Jr.",
    line: "25 points, 4 rebounds vs Incarnate Word", lineDate: "2026-12-23", pts: 25, reb: 4, ast: 0, min: 33, opp: "Incarnate Word", res: "W 79-69",
    season: "9.9 points, 1.7 rebounds per game", ppg: 9.9, path: "California", url: ESPN + "5239494" },
  { name: "Kennedy Henry", classOf: 2025, school: "Villanova", level: "NCAA Division I", pos: "G", year: "So.",
    line: "7 points, 7 assists, 2 rebounds vs UConn", lineDate: "2026-12-23", pts: 7, reb: 2, ast: 7, min: 33, opp: "UConn", res: "L 79-99",
    season: "11.5 points, 5.2 rebounds, 3.5 assists per game", ppg: 11.5,
    honor: "Big East All-Freshman (unanimous) and All-Defensive teams, 2026. Big 5 Rookie of the Year", url: ESPN + "5312737" },
  { name: "Olivia Jones", photo: "/photos/alumni/jones.jpg", photoFrom: "Westtown team Instagram, March 2025 (No. 11)", classOf: 2025, school: "Harvard", level: "NCAA Division I", pos: "G", year: "So.",
    line: "13 points, 6 assists, 5 rebounds vs UC Davis", lineDate: "2026-12-20", pts: 13, reb: 5, ast: 6, min: 31, opp: "UC Davis", res: "W 59-49",
    season: "9.8 points, 7.9 rebounds, 3.0 assists per game", ppg: 9.8,
    honor: "Ivy League Rookie of the Year, 2026 (unanimous)", url: ESPN + "5315682" },
  { name: "Joniyah Bland-Fitzpatrick", photo: "/photos/alumni/bland-fitzpatrick.jpg", photoFrom: "https://bgsufalcons.com/sports/womens-basketball/roster", classOf: 2023, school: "Bowling Green", level: "NCAA Division I", pos: "F", year: "Sr.",
    line: "9 points, 6 rebounds, 2 assists at Purdue Fort Wayne", lineDate: "2026-12-21", pts: 9, reb: 6, ast: 2, min: 28, opp: "Purdue Fort Wayne", res: "W 79-70 (OT)",
    season: "7.6 points, 4.3 rebounds, 2.4 assists per game", ppg: 7.6, path: "Seton Hall", url: ESPN + "5174944" },
  { name: "Savannah Curry", photo: "/photos/alumni/curry.jpg", photoFrom: "https://gousfbulls.com/sports/womens-basketball/roster", classOf: 2024, school: "South Florida", level: "NCAA Division I", pos: "G", year: "Jr.",
    line: "2 points, 6 rebounds in 28 minutes vs Middle Tennessee", lineDate: "2026-12-21", pts: 2, reb: 6, ast: 1, min: 28, opp: "Middle Tennessee", res: "W 77-65",
    season: "5.6 points, 3.3 rebounds per game", ppg: 5.6, path: "Temple", url: ESPN + "5240931" },
  { name: "Atlee Vanesko", photo: "/photos/alumni/vanesko.jpg", photoFrom: "https://ohiostatebuckeyes.com/sports/womens-basketball/roster", classOf: 2026, school: "Ohio State", level: "NCAA Division I", pos: "G", year: "Fr.",
    line: "2 points in 10 minutes vs Stanford", lineDate: "2026-12-20", pts: 2, reb: 0, ast: 0, min: 10, opp: "Stanford", res: "W 77-63",
    season: "3.6 points per game", ppg: 3.6, url: ESPN + "5456402" },
  { name: "Aidan Langley", classOf: 2025, school: "Loyola Maryland", level: "NCAA Division I", pos: "", year: "So.",
    line: "8 rebounds in 21 minutes vs William & Mary", lineDate: "2026-12-20", pts: 0, reb: 8, ast: 0, min: 21, opp: "William & Mary", res: "L 33-64",
    season: "10.6 points, 7.1 rebounds per game", ppg: 10.6, path: "Towson", url: ESPN + "5312034" },
  { name: "Kennedy Hall", photo: "/photos/alumni/hall.jpg", photoFrom: "https://hamptonpirates.com/sports/womens-basketball/roster", classOf: 2025, school: "Hampton", level: "NCAA Division I", pos: "F", year: "",
    line: "8 points, 3 rebounds vs Morgan State", lineDate: "2026-12-19", pts: 8, reb: 3, ast: 0, min: 21, opp: "Morgan State", res: "W 56-47",
    season: "6.0 points, 3.9 rebounds per game", ppg: 6.0, path: "Boston College", url: ESPN + "5311824" },
  { name: "Grace Sundback", classOf: 2023, school: "Siena", level: "NCAA Division I", pos: "G", year: "",
    line: "12 minutes vs Quinnipiac", lineDate: "2026-12-21", pts: 1, reb: 1, ast: 0, min: 12, opp: "Quinnipiac", res: "L 61-88",
    season: "2.6 points, 1.4 rebounds, 1.2 assists per game", ppg: 2.6, path: "Delaware", url: ESPN + "5177754" },
  { name: "Meliah Van-Otoo", photo: "/photos/alumni/van-otoo.jpg", photoFrom: "https://drexeldragons.com/sports/womens-basketball/roster", classOf: 2022, school: "Drexel", level: "NCAA Division I", pos: "G", year: "",
    line: "Played in a 63-42 win over Buffalo", lineDate: "2026-12-21", pts: 0, reb: 0, ast: 0, min: 2, opp: "Buffalo", res: "W 63-42",
    season: "", ppg: 0.7, path: "Loyola Maryland", url: ESPN + "5109223" },
  { name: "Michelle Olak", classOf: 2024, school: "Shippensburg", level: "NCAA Division II", pos: "F", year: "Jr.",
    line: "5 points, 3 rebounds vs Lock Haven", lineDate: "2026-12-20", pts: 5, reb: 3, ast: 0, min: 17, opp: "Lock Haven", res: "L 53-62",
    season: "9.9 points, 3.8 rebounds per game", ppg: 9.9, url: "https://shipraiders.com/sports/womens-basketball/roster/michelle-olak/14927" },
  { name: "Vianna Kanyamiheto-Watson", classOf: 2025, school: "Swarthmore", level: "NCAA Division III", pos: "G", year: "So.",
    line: "15 points, 3 rebounds, 3 assists at Penn State Brandywine", lineDate: "2026-12-08", pts: 15, reb: 3, ast: 3, min: 26, opp: "Penn State Brandywine", res: "W 88-55",
    season: "11.2 points, 4.2 rebounds, 2.2 assists per game", ppg: 11.2, url: "https://swarthmoreathletics.com/sports/womens-basketball/stats/2026-27" },
  { name: "Helena Lasic", photo: "/photos/alumni/lasic.jpg", photoFrom: "Westtown School signing day photo, December 2021", classOf: 2022, school: "Windsor", level: "U Sports (Canada)", pos: "F", year: "",
    line: "3 points, 6 rebounds vs Western", lineDate: "2026-11-28", pts: 3, reb: 6, ast: 1, min: 19, opp: "Western", res: "L 78-81",
    season: "5.6 points, 5.2 rebounds per game", ppg: 5.6, path: "Penn", url: "https://golancers.ca/sports/womens-basketball/roster" },
];

// Seniors on this year's team who have signed, as named by the school in its
// fall 2026 signing day post.
export const signees = [
  { name: "Jordyn Palmer", school: "South Carolina", photo: "/photos/players/jordyn-palmer.jpg" },
  { name: "Ashley Kreiger", school: "Virginia Tech", photo: "/photos/players/ashley-kreiger.jpg" },
  { name: "Lara Csaplar-Nagy", school: "Charleston", photo: "/photos/players/lara-csaplar-nagy.jpg" },
];

// College careers that are finished or were not traced.
export const finished = [
  { name: "Alexzeya (Lexi) Brooks", classOf: 2021, detail: "UMass, then LIU. Played through 2023-24." },
  { name: "JoJo Lacey", classOf: 2020, detail: "Signed with Boston College in 2020." },
  { name: "Amaya Douglas", classOf: 2020, detail: "Signed with Lafayette in 2020." },
];

// No Westtown girls player has been found on a WNBA, G League or overseas roster.
export const pros = [];

// All time greats: each honor is from a source in research/REPORT.md.
export const greats = [
  { name: "Jordyn Palmer", photo: "/photos/players/jordyn-palmer.jpg", classOf: 2027, pos: "Forward", honors: ["Gatorade Pennsylvania Player of the Year: 2024, 2025, 2026", "MaxPreps Pennsylvania Player of the Year: 2025, 2026", "Miss Pennsylvania Basketball, 2026", "Four time PAISAA First Team All-State", "USA Basketball gold: 2024 U17 World Cup, 2026 U18 AmeriCup (MVP)", "1,746 points and 894 rebounds through her junior year"], note: "On varsity since eighth grade, when she scored 31 against Paul VI. Three state titles and four league titles in her first four seasons. Signed with South Carolina." },
  { name: "Kaylene Smikle", photo: "/photos/alumni/smikle.jpg", classOf: 2022, pos: "Guard", honors: ["Gatorade Pennsylvania Player of the Year, 2022", "28 points in the 2022 state final", "FSL All-League first team, 2022", "1,000 career points"], note: "Led Westtown to its first state championship, then gave her $11,000 in Gatorade grant money to the Westtown girls basketball program. All-Big Ten first team at Maryland in 2025." },
  { name: "Meliah Van-Otoo", photo: "/photos/alumni/van-otoo.jpg", classOf: 2022, pos: "Point guard", honors: ["Captain of the first state title team", "Go ahead basket with 31 seconds left in the 2022 state final", "16 points in the 2020 league final as a sophomore"], note: "The point guard for Fran Burbidge's first three teams at Westtown." },
  { name: "Grace Sundback", classOf: 2023, pos: "Guard", honors: ["FSL All-League first team, 2022 and 2023", "League and state champion in 2022 and 2023", "Co-captain in 2022, captain in 2023"], note: "Scored 15 in the 2023 national semifinal against Montverde Academy." },
  { name: "Zahra King", photo: "/photos/alumni/king.jpg", classOf: 2024, pos: "Guard", honors: ["FSL All-League first team, 2022 and 2023", "21 points in the 2023 state final", "The rebound at the buzzer that sealed the 2022 state final"], note: "" },
  { name: "Savannah Curry", photo: "/photos/alumni/curry.jpg", classOf: 2024, pos: "Guard", honors: ["FSL All-League first team, 2023; All-League, 2024", "15 points in the 2024 state final", "Team captain"], note: "" },
  { name: "Olivia Jones", photo: "/photos/alumni/jones.jpg", classOf: 2025, pos: "Guard", honors: ["FSL All-League, 2024", "Team captain, 2025", "Ivy League Rookie of the Year at Harvard, 2026"], note: "Broke her tibia 48 seconds into the 2024-25 season and came back for the league semifinals." },
  { name: "Atlee Vanesko", photo: "/photos/alumni/vanesko.jpg", classOf: 2026, pos: "Guard", honors: ["Three year captain", "FSL All-League, 2024", "Three state titles and four league titles"], note: "Signed with Ohio State." },
  { name: "Alexzeya Brooks", classOf: 2021, pos: "Guard", honors: ["20 points in the 2020 league final", "FSL All-League first team, 2020", "1,000 career points"], note: "" },
  { name: "JoJo Lacey", classOf: 2020, pos: "", honors: ["FSL All-League first team, 2019 and 2020", "2020 league champion"], note: "Signed with Boston College." },
];

// Neither the school nor the program lists a hall of fame for girls basketball.
export const hall = [];

// Photos from the school's own albums that show alumni by name (the names are
// printed on the certificates or in the school's caption).
export const albums = [
  { src: "/photos/all-league-2026.jpg", w: 650, h: 700, caption: "2025-26 winter awards: Jordyn Palmer, Jada Lynch, Ashley Kreiger and Atlee Vanesko, now at Ohio State" },
  { src: "/photos/all-league-2024.jpg", w: 900, h: 931, caption: "2024 All-League first team: Jordyn Palmer and Savannah Curry, now at South Florida" },
  { src: "/photos/signees-2027.jpg", w: 1200, h: 901, caption: "Signing day, fall 2026: Lara Csaplar-Nagy, Jordyn Palmer and Ashley Kreiger" },
];
