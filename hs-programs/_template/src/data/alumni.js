// ALUMNI: playing now, the pros, and the all time greats.
// PLACEHOLDER people for a made up program. Replace all of it.

// The date the "latest line" column was last checked. Shown on the page.
export const alumniAsOf = "2026-12-22";

// Playing in college this season. line is the latest box score line, exactly as
// the college prints it, and lineDate is the date of that game. Leave line ""
// when you could not confirm one: the row then shows the school only.
//   name, classOf (high school class), school, level ("NCAA Division I"), pos, year ("Jr.")
//   line, lineDate ("2026-12-20"), season (season averages, optional), url (college roster page, optional)
export const college = [
  { name: "Jordan Example", classOf: 2026, school: "Sample State", level: "NCAA Division I", pos: "G", year: "Fr.", line: "11 points, 3 assists vs Placeholder Tech", lineDate: "2026-12-20", season: "8.4 points per game", url: "" },
  { name: "Riley Placeholder", classOf: 2026, school: "Example College", level: "NCAA Division II", pos: "G", year: "Fr.", line: "6 points, 7 assists at Lorem University", lineDate: "2026-12-19", season: "", url: "" },
  { name: "Taylor Proxy", classOf: 2023, school: "Ipsum University", level: "NCAA Division I", pos: "F", year: "Sr.", line: "17 points, 9 rebounds vs Demo State", lineDate: "2026-12-21", season: "14.2 points, 7.9 rebounds per game", url: "" },
  { name: "Casey Standin", classOf: 2024, school: "Mockup College", level: "NCAA Division III", pos: "F", year: "Jr.", line: "", lineDate: "", season: "", url: "" },
  { name: "Finley Draft", classOf: 2025, school: "Filler Community College", level: "Junior college", pos: "G", year: "So.", line: "22 points vs Proxy CC", lineDate: "2026-12-12", season: "", url: "" },
];

// Played or playing for pay. league: "NBA", "G League", "Overseas" and so on.
export const pros = [
  { name: "Morgan Tester", classOf: 1987, league: "NBA", detail: "Placeholder: seven seasons with two teams after four years at Sample State." },
  { name: "Alex Specimen", classOf: 1993, league: "Overseas", detail: "Placeholder: nine seasons in three countries." },
];

// All time greats: the players a visitor expects to find. honors is a short list.
export const greats = [
  { name: "Morgan Tester", classOf: 1987, pos: "Forward", honors: ["State Player of the Year, 1987", "Program scoring leader"], note: "Placeholder sentence about the player." },
  { name: "Casey Fixture", classOf: 2002, pos: "Center", honors: ["All State, 2002", "Single season rebound record"], note: "Placeholder sentence about the player." },
  { name: "Taylor Proxy", classOf: 2019, pos: "Guard", honors: ["All State, 2019", "State champion"], note: "Placeholder sentence about the player." },
  { name: "Blake Mockup", classOf: 1974, pos: "Guard", honors: ["All Conference, 1973 and 1974"], note: "" },
];

// Hall of fame, if the school or program has one. Leave [] to drop the block.
export const hall = [
  { name: "Ray Example", role: "Head coach, 1979 to 1998", inducted: 2004 },
  { name: "Morgan Tester", role: "Class of 1987", inducted: 2004 },
  { name: "Walt Placeholder", role: "Head coach, 1961 to 1979", inducted: 2006 },
  { name: "The 1986-87 team", role: "State champions", inducted: 2012 },
];
