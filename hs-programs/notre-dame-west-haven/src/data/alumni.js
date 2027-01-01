// ALUMNI: playing now, the pros, and the all time greats. From research/data.json (alumni, records).
// Every college line was read on the college's own site or ESPN on January 1, 2027.
// Nobody is listed with anything but the years he played here and his college or pro teams.

// FACES. All from the school's own 2024-25 roster page, its gallery of the 2023 SCC final and its hall of
// fame page. The colleges' sites do not allow their roster photos to be read by a program, so no college
// headshot is used. The 2022-23 roster photos stay on that season's own page and are not used here.
export const portraits = {
  "Abdou Toure": { src: "/photos/roster-2024-25/abdou-toure.jpg", pos: "50% 15%", from: "school", url: "https://www.notredamehs.com/athletics/basketball/basketball-roster-2024-25" },
  "Landon Krygier": { src: "/photos/roster-2024-25/landon-krygier.jpg", pos: "50% 15%", from: "school", url: "https://www.notredamehs.com/athletics/basketball/basketball-roster-2024-25" },
  "Quincy Dormevil": { src: "/photos/roster-2024-25/quincy-dormevil.jpg", pos: "50% 15%", from: "school", url: "https://www.notredamehs.com/athletics/basketball/basketball-roster-2024-25" },
  "George Ganim": { src: "/photos/roster-2024-25/george-ganim.jpg", pos: "50% 15%", from: "school", url: "https://www.notredamehs.com/athletics/basketball/basketball-roster-2024-25" },
  "Jonathan Jones": { src: "/photos/roster-2024-25/jonathan-jones.jpg", pos: "50% 15%", from: "school", url: "https://www.notredamehs.com/athletics/basketball/basketball-roster-2024-25" },
  "Mekhi Conner": { src: "/photos/alumni/mekhi-conner.jpg", pos: "50% 30%", from: "school", url: "https://www.notredamehs.com/athletics/photo-galleries/nd-basketball-scc-championship-3-2-23" },
  "Timaury Gay": { src: "/photos/alumni/timaury-gay.jpg", pos: "50% 30%", from: "school", url: "https://www.notredamehs.com/athletics/photo-galleries/nd-basketball-scc-championship-3-2-23" },
  "Greg Mangano": { src: "/photos/alumni/greg-mangano.jpg", pos: "50% 15%", from: "school", url: "https://www.notredamehs.com/alumni/alumni-events/athletic-hall-of-fame/greg-mangano-08" },
};

// The date the college lines were last checked. Shown on the page.
export const alumniAsOf = "2027-01-01";

// Playing in college this season.
export const college = [
  { name: "Abdou Toure", classOf: 2026, school: "Arkansas", level: "NCAA Division I", pos: "G", year: "Fr.",
    line: "", lineDate: "", note: "14 games, 82 points, 30 rebounds and 11 assists through Dec. 29. Season high: 16 points and 6 rebounds vs Central Michigan on Dec. 22", season: "", url: "https://arkansasrazorbacks.com/roster/abdou-toure/" },
  { name: "Mekhi Conner", classOf: 2023, school: "Incarnate Word", level: "NCAA Division I", pos: "G", year: "Jr.",
    line: "12 points, 6 rebounds, 8 assists at Arizona", lineDate: "2026-12-28", season: "13 games, 5.7 points and 4.5 assists a game", url: "https://uiwcardinals.com/sports/mens-basketball/roster/mekhi-connor/14944" },
  { name: "Landon Krygier", classOf: 2026, school: "Sacred Heart", level: "NCAA Division I", pos: "F", year: "Fr.",
    line: "", lineDate: "", note: "On the 2026-27 roster, per ESPN", season: "", url: "https://www.espn.com/mens-college-basketball/team/roster/_/id/2529" },
  { name: "Jonathan Jones", classOf: 2026, school: "Johnson & Wales", level: "NCAA Division III", pos: "F", year: "Fr.",
    line: "9 points, 11 rebounds vs Mitchell", lineDate: "2026-12-12", season: "12 games, 115 points, 81 rebounds", url: "https://providence.jwuathletics.com/sports/mens-basketball/roster/jonathan-jones/9889" },
  { name: "Justin Garretson", classOf: 2024, school: "Western New England", level: "NCAA Division III", pos: "C", year: "Jr.",
    line: "8 points, 8 rebounds vs Wesleyan", lineDate: "2026-12-12", season: "10 games, 67 points, 40 rebounds", url: "https://wnegoldenbears.com/sports/mens-basketball/roster/justin-garretson/12082" },
  { name: "Quincy Dormevil", classOf: 2026, school: "Springfield College", level: "NCAA Division III", pos: "G", year: "Fr.",
    line: "5 points, 4 rebounds at Williams", lineDate: "2026-12-12", season: "8 games, 32 points", url: "https://springfieldcollegepride.com/sports/mens-basketball/roster/quincy-dormevil/13877" },
  { name: "George Ganim", classOf: 2026, school: "Springfield College", level: "NCAA Division III", pos: "G", year: "Fr.",
    line: "", lineDate: "", note: "On the 2026-27 roster. One game so far", season: "", url: "https://springfieldcollegepride.com/sports/mens-basketball/roster/george-ganim/13874" },
  { name: "Tyrell Bryant", classOf: 2026, school: "Rivier", level: "NCAA Division III", pos: "G", year: "Fr.",
    line: "", lineDate: "", note: "On the 2026-27 roster. Three games so far", season: "", url: "https://rivierathletics.com/sports/mens-basketball/roster/tyrell-bryant/5322" },
];

// Everyone who turned pro.
export const pros = [
  { name: "Tremont Waters", classOf: 2017, league: "NBA and overseas", team: "ASVEL, France", detail: "LSU, then the 51st pick of the 2019 NBA draft by the Boston Celtics. Celtics 2019 to 2021, NBA G League Rookie of the Year in 2020, 10 day contracts with Toronto and Washington, then Puerto Rico, France and China. Signed with ASVEL on August 23, 2026" },
  { name: "Greg Mangano", classOf: 2008, league: "Overseas", detail: "Yale's career leader in blocked shots and a two time first team All-Ivy pick. Ten pro seasons in Europe and Asia, 2012 to 2022, with two championships" },
  { name: "Keith Bullock", classOf: 1989, league: "USBL and CBA", detail: "1,992 points and 1,012 rebounds at Manhattan, the 1993 MAAC Player of the Year. Connecticut Skyhawks and Connecticut Pride in the 1990s" },
];

// All time greats.
export const greats = [
  { name: "Abdou Toure", classOf: 2026, pos: "Guard", honors: ["School record 1,981 points", "Allen Iverson National High School Player of the Year, 2026", "Three time SCC Player of the Year", "Connecticut Gatorade Player of the Year, 2025 and 2026"],
    note: "Four varsity seasons, two state championships and four SCC championships. He scored 49 against Wilbur Cross in 2024 and 27 in the 2025 state final, averaged 24.6 points as a senior, and now plays at Arkansas" },
  { name: "Tremont Waters", classOf: 2017, pos: "Guard", honors: ["SCC Player of the Year, 2017", "Jordan Brand Classic, 2017", "First team All-SCC, 2016-17"],
    note: "On the 2016-17 team that won all 20 regular season games and was ranked No. 1 in the state, a first for the program. The first SCC player chosen for the Jordan Brand Classic" },
  { name: "Greg Mangano", classOf: 2008, pos: "", honors: ["Two time All-State", "All-Quinnipiac Division, 2006-07 and 2007-08", "Notre Dame Athletic Hall of Fame, 2026"],
    note: "His senior team went 21-4. He went on to Yale and played for the United States at the 2011 World University Games" },
  { name: "Keith Bullock", classOf: 1989, pos: "", honors: ["Notre Dame Athletic Hall of Fame, 2024", "Manhattan Hall of Fame, 2003"], note: "" },
  { name: "Eric Walania", classOf: 1994, pos: "", honors: ["1,354 points"], note: "The school's scoring leader from 1994 until February 2025" },
  { name: "Connor Raines", classOf: 2019, pos: "", honors: ["1,349 points, third on the school's list", "SCC Player of the Year, 2019", "First team All-SCC, 2017-18 and 2018-19"], note: "Went on to UT Rio Grande Valley" },
  { name: "Pete Santos", classOf: 1998, pos: "", honors: ["1,344 points, fourth on the school's list", "All-Quinnipiac Division, 1995-96, 1996-97 and 1997-98"], note: "A senior on the 1998 Class L state finalists" },
  { name: "Stan MacLachlan", classOf: 1972, pos: "", honors: ["1,326 points, fifth on the school's list"], note: "The school's alumni basketball night carries his name" },
  { name: "Mekhi Conner", classOf: 2023, pos: "Guard", honors: ["SCC Player of the Year, 2023", "First team All-SCC, 2021-22 and 2022-23", "All-SCC West Division, 2020-21"], note: "A guard on the first two SCC championship teams. Now at Incarnate Word" },
  { name: "Zach Laput", classOf: 2020, pos: "", honors: ["SCC Player of the Year, 2020", "First team All-SCC, 2018-19 and 2019-20"], note: "Went on to Bentley" },
  { name: "Landon Krygier", classOf: 2026, pos: "Forward", honors: ["First team All-SCC three times, 2023-24 to 2025-26", "All-State, 2025"], note: "On both state championship teams. Now at Sacred Heart" },
  { name: "Travis Upchurch Jr.", pos: "", honors: ["Most outstanding player of the 2024 Division I state final", "First team All-SCC, 2023-24"], note: "15 points, 7 assists and 5 rebounds in the 52-46 win over St. Bernard that finished the 28-0 season" },
  { name: "Jason Shea", classOf: 1997, pos: "", honors: ["Honorable mention All-State, 1997", "All-Quinnipiac Division, 1996-97"], note: "Captain of the 17-8 team of 1996-97 and a senior captain at Connecticut College. Notre Dame's head coach since 2013-14" },
];

// The school's Athletic Hall of Fame, basketball. It inducts every two years.
export const hall = [
  { name: "Greg Mangano", role: "Class of 2008", inducted: 2026 },
  { name: "Keith Bullock", role: "Class of 1989", inducted: 2024 },
  { name: "Cooper Gardiner", role: "Class of 1984. Basketball, football and track", inducted: 2024 },
  { name: "G. Michael Palladino", role: "Class of 1987. Basketball, cross country and track", inducted: 2024 },
  { name: "Joseph Patton", role: "Class of 1965. Baseball, basketball and football", inducted: 2024 },
  { name: "The 1960 basketball team", role: "Class L state finalists", inducted: 2024 },
];
export const hallNote = "The basketball names in the two classes the school has announced, 2024 and 2026. Earlier members are on the school's digital hall of fame, which could not be read.";

// Others the school lists on its own "Play in College" page (it stops at the class of 2023), with the college it prints.
// Shown under the pros on the Next Level page.
export const wentOn = [
  { name: "Timaury Gay", classOf: 2023, school: "Franklin Pierce" },
  { name: "Amare Davis", classOf: 2022, school: "Dean College" },
  { name: "Drew Lazarre", classOf: 2022, school: "Trinity College" },
  { name: "Andre Nugent", classOf: 2022, school: "St. Elizabeth University" },
  { name: "Clinton Springer", classOf: 2022, school: "Marywood University" },
  { name: "Zach Laput", classOf: 2020, school: "Bentley" },
  { name: "Bengaly Cherif", classOf: 2019, school: "Mitchell College" },
  { name: "Jaiden Kimbro", classOf: 2019, school: "Rhode Island College" },
  { name: "Connor Raines", classOf: 2019, school: "UT Rio Grande Valley" },
  { name: "Trevon Setzer-Smith", classOf: 2019, school: "Manhattanville College" },
  { name: "Alec Kinder", classOf: 2018, school: "University of St. Joseph" },
  { name: "Chuck Dikko", classOf: 2017, school: "Connecticut College" },
  { name: "Jalanni White", classOf: 2017, school: "Canisius" },
];
export const wentOnNote = "From the school's own Play in College list, which stops at the class of 2023. Jalanni White's college is from New England Recruiting Report. Coach Shea's school bio says more than 40 of his players have gone on to play in college: these are the names that were found.";
