// ALUMNI: playing now, the pros, and the all time greats. Facts from research/data.json (alumni, records).
// College rows were read on the official roster pages on January 1, 2027. Season lines for the three
// Division I players are from ESPN. Recruiting ratings, transfers and health notes are left out on purpose.

export const portraits = {
  "ZaKiyah Johnson": { src: "/photos/alumni/zakiyah-johnson.jpg", pos: "50% 12%", from: "school", url: "https://sha.shslou.org/apps/news/article/1585546" },
  "Grace Berger": { src: "/photos/alumni/grace-berger.jpg", pos: "50% 10%", from: "commons", author: "Alexander Jonesi", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Grace_Berger.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0" },
};

// The hall of fame below is the state's, not the school's.
export const hallName = "Kentucky High School Basketball Hall of Fame";

export const alumniAsOf = "2027-01-01";

export const college = [
  { name: "ZaKiyah Johnson", classOf: 2025, school: "LSU", level: "NCAA Division I", pos: "G", year: "So.", line: "13 points, 6 rebounds, 2 steals at Auburn", lineDate: "2026-12-31", season: "14.5 points and 6.6 rebounds in 16 games", url: "https://lsusports.net/sports/wbball/roster/player/zakiyah-johnson/" },
  { name: "Bri Wilkins", classOf: 2026, school: "Marshall", level: "NCAA Division I", pos: "G", year: "Fr.", line: "2 points at Troy", lineDate: "2026-12-30", season: "12 games", url: "https://herdzone.com/sports/womens-basketball/roster/bri-wilkins/11206" },
  { name: "Reagan Bender", classOf: 2024, school: "Louisville", level: "NCAA Division I", pos: "G", year: "Jr.", line: "", lineDate: "", season: "16 games", note: "On the 2026-27 roster", url: "https://gocards.com/sports/wbball/roster/reagan-bender/18089" },
  { name: "Morgan Frey", classOf: 2025, school: "Thomas More", level: "NCAA Division II", pos: "F", year: "R-Fr.", line: "", lineDate: "", season: "", note: "On the 2026-27 roster", url: "https://thomasmoresaints.com/sports/womens-basketball/roster" },
  { name: "Addison Kincaid", classOf: 2025, school: "Hillsdale", level: "NCAA Division II", pos: "C", year: "So.", line: "", lineDate: "", season: "", note: "On the 2026-27 roster", url: "https://hillsdalechargers.com/sports/womens-basketball/roster" },
  { name: "Claire Russell", classOf: 2024, school: "Centre", level: "NCAA Division III", pos: "G", year: "Jr.", line: "", lineDate: "", season: "", note: "On the 2026-27 roster", url: "https://centrecolonels.com/sports/womens-basketball/roster" },
];

export const pros = [
  { name: "Grace Berger", classOf: 2018, league: "WNBA and overseas", team: "Movistar Estudiantes, Spain", detail: "Indiana, 2018 to 2023, four times first team All-Big Ten. The seventh pick of the 2023 WNBA draft, by the Indiana Fever. Signed with Movistar Estudiantes in November 2026, per Wikipedia" },
  { name: "Crystal Kelly", classOf: 2004, league: "WNBA", detail: "Western Kentucky, 2004 to 2008, Sun Belt Player of the Year in 2008. Drafted 31st by the Houston Comets in 2008 and played 93 WNBA games for Sacramento, Detroit and San Antonio. An assistant coach at Kentucky since 2023" },
];

export const greats = [
  { name: "ZaKiyah Johnson", classOf: 2025, honors: ["Kentucky Miss Basketball, 2025", "McDonald's All-American, 2025", "Sweet 16 MVP four times, 2022 to 2025", "Gatorade Kentucky Player of the Year four times", "Four state titles"], note: "25.7 points, 7.3 rebounds, 3.8 assists and 2.4 steals a game as a senior, per MaxPreps. A gold medal with the USA under 18 team in 2024. Now a sophomore at LSU, on the 2026 All-SEC Freshman Team." },
  { name: "Crystal Kelly", classOf: 2004, honors: ["Kentucky Miss Basketball, 2004", "Sweet 16 MVP, 2003", "183 Sweet 16 points, tied for the most in the KHSAA record book of March 2023", "Three state titles, 2002 to 2004"], note: "2,377 points and 1,478 rebounds at Sacred Heart, per the Kentucky High School Basketball Hall of Fame." },
  { name: "Carly Ormerod", classOf: 2005, honors: ["Kentucky Miss Basketball, 2005", "Sweet 16 MVP, 2002 and 2004", "First team all state, 2003, 2004 and 2005", "Three state titles, 2002 to 2004"], note: "177 points and 47 assists in the Sweet 16. Played at Kentucky." },
  { name: "Grace Berger", classOf: 2018, honors: ["Three time all state pick, per Wikipedia", "7th Region champion, 2017"], note: "492 points in 34 games going into the 2017 Sweet 16, per the KHSAA media notes." },
  { name: "Reagan Bender", classOf: 2024, honors: ["Four state titles as a four year starter", "First team all state, 2023", "Sweet 16 All-Tournament Team, 2023 and 2024"], note: "1,818 points, 477 rebounds and 212 three pointers, and a 128-20 team record in her four seasons, per her Louisville roster page. Scored 18 in the 2024 final." },
  { name: "Josie Gilvin", classOf: 2022, honors: ["Sweet 16 MVP, 2021", "First team all state, 2021 and 2022", "7th Region Player of the Year, 2022", "Two state titles"], note: "Made 13 of 14 free throws against Anderson County in the 2021 semifinal. Played at Western Kentucky and at Kentucky." },
  { name: "Triniti Ralston", classOf: 2023, honors: ["Sweet 16 All-Tournament Team, 2021, 2022 and 2023", "Three state titles"], note: "Scored 18 in the 2021 final and made 16 free throws against Bowling Green in the quarterfinal, which is on the Sweet 16 record list." },
  { name: "Angelina Pelayo", classOf: 2024, honors: ["Four state titles", "Sweet 16 All-Tournament Team, 2024"], note: "Scored her 1,000th point late in the 2023 state final. Signed with UNC Wilmington in November 2023, per the school." },
  { name: "Carla Amlung", honors: ["Sweet 16 All-Tournament Team, 1976", "State champion, 1976"], note: "35 points against West Hardin and 48 rebounds in the 1976 tournament, both in the KHSAA record book." },
  { name: "Missy Brown", honors: ["Sweet 16 All-Tournament Team, 1976", "State champion, 1976"], note: "Scored 20 in the 1976 final, 68-55 over Butler." },
  { name: "Morgan Frey", classOf: 2025, honors: ["Sweet 16 All-Tournament Team, 2025", "Three state titles, 2023 to 2025"], note: "6 points and 10 rebounds in the 2025 final. Now at Thomas More." },
  { name: "Alexandra Wolff", classOf: 2022, honors: ["Sweet 16 All-Tournament Team, 2021", "Two state titles"], note: "Scored 10 in the 2021 final." },
];

export const hall = [
  { name: "Bunny Daugherty", role: "Head coach of the 1976 state champions", inducted: 2014 },
  { name: "Crystal Kelly", role: "Class of 2004", inducted: 2014 },
  { name: "Carly Ormerod", role: "Class of 2005", inducted: 2016 },
  { name: "Donna Bender Moir", role: "Class of 1979, head coach since 1991", inducted: 2016 },
];
