// ALUMNI: playing now, the pros, and the all time greats.
// PLACEHOLDER people for a made up program. Replace all of it.

// FACES. One entry per person, keyed by the name exactly as the lists below spell
// it. Wherever that name shows as an alumnus (Next Level, All Time Greats, the pros,
// the 1,000 point club, the home page) this picture shows beside it. No entry: a tile with
// the class year ('19) shows instead, and a list where fewer than half have a picture shows
// no tiles at all. Never put a face to a name without proof.
//   src      "/photos/alumni/first-last.jpg", a portrait about 480 x 600
//   pos      object-position, near "50% 15%"
//   from     "college" (official roster headshot), "school", or "commons"
//   url      the page it came from. For Commons: the file page
//   author, license, licenseUrl   Commons only, exactly as the file page states them
//   classOf  only when two alumni share a name
export const portraits = {
  "Morgan Tester": { src: "/photos/placeholder-face-4.svg", pos: "50% 15%", from: "commons", author: "A. Photographer", license: "CC BY-SA 4.0", url: "https://example.com/commons-file-page", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  "Morgan Draft": { src: "/photos/placeholder-face-5.svg", pos: "50% 15%", from: "college", url: "https://example.com/roster" },
  "Taylor Proxy": { src: "/photos/placeholder-face-1.svg", pos: "50% 15%", from: "school" },
};

// The date the "latest line" column was last checked. Shown on the page.
export const alumniAsOf = "2026-12-22";

// Playing in college this season. line is the latest box score line, exactly as
// the college prints it, and lineDate is the date of that game. Leave line ""
// when you could not confirm one: the row then shows the school only, or note when there
// is one ("On the 2026-27 roster").
//   name, classOf (high school class), school, level ("NCAA Division I"), pos, year ("Jr.")
//   line, lineDate ("2026-12-20"), season (season averages, optional), url (college roster page, optional)
export const college = [
  { name: "Jordan Example", classOf: 2026, school: "Sample State", level: "NCAA Division I", pos: "G", year: "Fr.", line: "11 points, 3 assists vs Placeholder Tech", lineDate: "2026-12-20", season: "8.4 points per game", url: "" },
  { name: "Riley Placeholder", classOf: 2026, school: "Example College", level: "NCAA Division II", pos: "G", year: "Fr.", line: "6 points, 7 assists at Lorem University", lineDate: "2026-12-19", season: "", url: "" },
  { name: "Morgan Draft", classOf: 2023, school: "Ipsum University", level: "NCAA Division I", pos: "F", year: "Sr.", line: "17 points, 9 rebounds vs Demo State", lineDate: "2026-12-21", season: "14.2 points, 7.9 rebounds per game", url: "" },
  { name: "Casey Standin", classOf: 2024, school: "Mockup College", level: "NCAA Division III", pos: "F", year: "Jr.", line: "", lineDate: "", season: "", url: "" },
  { name: "Finley Draft", classOf: 2025, school: "Filler Community College", level: "Junior college", pos: "G", year: "So.", line: "22 points vs Proxy CC", lineDate: "2026-12-12", season: "", url: "" },
];

// Everyone who turned pro, playing now or not. league: "NBA", "G League", "Overseas" and so on
// (a small label under the name). team and detail may end with or without a period.
// Somebody who is also in greats or in the hall of fame keeps one entry on All Time Greats, which
// takes the league, the team and the line from here. detail: the career in one line. For someone playing now, all optional: team, line (the
// latest box score line), lineDate, url (the page it is from). With a line the player
// also joins the alumni block on the home page.
export const pros = [
  { name: "Morgan Tester", classOf: 1987, league: "NBA", detail: "Placeholder: seven seasons with two teams after four years at Sample State." },
  { name: "Alex Specimen", classOf: 1993, league: "Overseas", detail: "Placeholder: nine seasons in three countries." },
  { name: "Taylor Proxy", classOf: 2019, league: "Overseas", team: "Mock City", detail: "", line: "14 points, 5 assists vs Specimen Club", lineDate: "2026-12-20" },
];

// All time greats: the players a visitor expects to find. honors is a short list.
export const greats = [
  { name: "Morgan Tester", classOf: 1987, pos: "Forward", honors: ["State Player of the Year, 1987", "Program scoring leader"], note: "Placeholder sentence about the player." },
  { name: "Casey Fixture", classOf: 2002, pos: "Center", honors: ["All State, 2002", "Single season rebound record"], note: "Placeholder sentence about the player." },
  { name: "Taylor Proxy", classOf: 2019, pos: "Guard", honors: ["All State, 2019", "State champion"], note: "Placeholder sentence about the player." },
  { name: "Blake Mockup", classOf: 1974, pos: "Guard", honors: ["All Conference, 1973 and 1974"], note: "" },
];

// Hall of fame, if the school or program has one. Leave [] to drop the block.
//   name, role ("Class of 1987", "Head coach, 1979 to 1998"), inducted (year)
export const hall = [
  { name: "Ray Example", role: "Head coach, 1979 to 1998", inducted: 2004 },
  { name: "Morgan Tester", role: "Class of 1987", inducted: 2004 },
  { name: "Walt Placeholder", role: "Head coach, 1961 to 1979", inducted: 2006 },
  { name: "The 1986-87 team", role: "State champions", inducted: 2012 },
];
