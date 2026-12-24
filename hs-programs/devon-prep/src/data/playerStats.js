// PLAYER STATS for the 2026-27 roster. Real numbers only.
// Source for every season line: MaxPreps team stats (the printable team stats
// view for each season), entered by the team. 2026-27 was last updated on
// Dec. 14, 2026 and covers the games through Dec. 12. Earlier seasons are final.
// Single game lines come from game stories and the school's own recaps.
// Nothing here is estimated. A player with no published line has no entry and
// his page says so.
//   season rows: gp, min, pts, fgm, fga, tpm, tpa, ftm, fta, reb, ast, stl, blk
//   (earlier seasons where MaxPreps was only read for totals leave shooting null)

export const statsSource = "MaxPreps team stats, entered by the team";
export const statsThrough = "2026-12-14";
export const statsNote = "This season's numbers are as posted on MaxPreps on Dec. 14, 2026, covering the games through Dec. 12.";

const row = (season, cls, num, gp, min, pts, fgm, fga, tpm, tpa, ftm, fta, reb, ast, stl, blk) =>
  ({ season, cls, num, gp, min, pts, fgm, fga, tpm, tpa, ftm, fta, reb, ast, stl, blk });
const N = null;

export const playerStats = {
  "Shawn Wheeler": { photo: "/photos/players/wheeler.jpg", seasons: [
    row("2026-27", "Sr.", "2", 4, 34, 10, 4, 8, 2, 4, 0, 0, 4, 1, 1, 0),
    row("2025-26", "Jr.", "15", 8, 44, 3, 1, 5, 1, 3, 0, 0, 7, 8, 1, 0),
  ], lines: [
    { date: "2026-12-12", opp: "Norristown", result: "W 69-43", line: "Two threes in the second half", src: "School recap" },
  ], honors: ["Member of the 2026 PIAA Class 4A championship team"] },
  "Dillon Johnson": { photo: "/photos/players/johnson-d.jpg", seasons: [
    row("2026-27", "Sr.", "3", 4, 77, 26, 9, 24, 8, 22, 0, 0, 7, 3, 8, 1),
    row("2025-26", "Jr.", "3", 27, 372, 142, 48, 97, 32, 73, 14, 18, 38, 23, 25, 3),
  ], lines: [
    { date: "2026-12-12", opp: "Norristown", result: "W 69-43", line: "11 points in the first half", src: "School recap" },
  ], honors: ["Member of the 2026 PIAA Class 4A championship team"] },
  "Jaden Craft": { photo: "/photos/players/craft.jpg", seasons: [
    row("2026-27", "Sr.", "10", 4, 115, 59, 20, 31, 12, 20, 7, 12, 10, 10, 8, 2),
    row("2025-26", "Jr.", "10", 27, 661, 293, 85, 201, 41, 122, 82, 102, 109, 58, 53, 13),
    row("2024-25", "So.", "10", 9, 35, 14, N, N, N, N, N, N, 6, 2, 2, 0),
    row("2023-24", "Fr.", "", 7, 27, 2, N, N, N, N, N, N, 0, 2, 1, 0),
  ], lines: [
    { date: "2026-12-07", opp: "Sankofa Freedom", result: "W 71-39", line: "16 points", src: "School recap" },
    { date: "2026-03-19", opp: "Obama Academy", result: "W 58-41", line: "21 points on 5 of 10 shooting in the state final", src: "The Philadelphia Inquirer" },
  ], honors: ["Class 4A All-State second team, 2025-26", "PIAA Hoopsfest All-Championships Team, 2026", "State champion, 2024, 2025 and 2026"] },
  "Saeed Garrett": { photo: "/photos/players/garrett.jpg", seasons: [
    row("2026-27", "Jr.", "11", 4, 51, 7, 3, 18, 1, 11, 0, 0, 4, 3, 5, 0),
    row("2025-26", "So.", "11", 23, 241, 73, 23, 82, 13, 51, 14, 18, 18, 19, 8, 0),
  ], lines: [], honors: ["Member of the 2026 PIAA Class 4A championship team"] },
  "Cooper Fairlamb": { photo: "/photos/players/fairlamb.jpg", seasons: [
    row("2026-27", "Sr.", "13", 4, 121, 30, 14, 43, 2, 9, 0, 0, 19, 31, 5, 1),
    row("2025-26", "Jr.", "13", 26, 687, 212, 81, 204, 12, 52, 38, 53, 96, 107, 29, 9),
    row("2024-25", "So.", "13", 17, 121, 30, N, N, N, N, N, N, 12, 9, 3, 0),
    row("2023-24", "Fr.", "", 15, 163, 25, N, N, N, N, N, N, 11, 11, 2, 2),
  ], lines: [
    { date: "2026-12-07", opp: "Sankofa Freedom", result: "W 71-39", line: "16 points", src: "School recap" },
    { date: "2026-03-19", opp: "Obama Academy", result: "W 58-41", line: "12 points in the state final", src: "The Philadelphia Inquirer" },
    { date: "2024-03-23", opp: "Franklin Area", result: "W 60-56", line: "3 points in the state final, as a freshman", src: "City of Basketball Love" },
    { date: "2024-03-01", opp: "Math, Civics and Sciences", result: "W 53-33", line: "7 points in the District 12 final, as a freshman", src: "City of Basketball Love" },
  ], honors: ["Class 4A All-State third team, 2025-26", "State champion, 2024, 2025 and 2026"] },
  "Nicholas Macciocca": { seasons: [
    row("2026-27", "Sr.", "14", 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0),
  ], lines: [], honors: [] },
  "James Kaune": { photo: "/photos/players/kaune.jpg", seasons: [
    row("2026-27", "Jr.", "15", 4, 74, 23, 7, 17, 0, 2, 9, 12, 14, 0, 5, 4),
    row("2025-26", "So.", "34", 21, 184, 57, 23, 63, 6, 15, 7, 16, 27, 10, 10, 1),
  ], lines: [
    { date: "2026-12-07", opp: "Sankofa Freedom", result: "W 71-39", line: "15 points off the bench", src: "School recap" },
  ], honors: ["Member of the 2026 PIAA Class 4A championship team"] },
  "Caleb Tesfaye": { photo: "/photos/players/tesfaye.jpg", seasons: [
    row("2026-27", "Jr.", "20", 4, 84, 27, 13, 25, 1, 11, 0, 0, 11, 8, 11, 3),
    row("2025-26", "So.", "20", 20, 159, 49, 21, 49, 1, 9, 6, 8, 27, 4, 4, 7),
  ], lines: [], honors: ["Member of the 2026 PIAA Class 4A championship team"] },
  "John Doogan": { photo: "/photos/players/doogan.jpg", seasons: [
    row("2026-27", "Sr.", "21", 4, 70, 17, 8, 17, 1, 4, 0, 0, 10, 5, 6, 1),
    row("2025-26", "Jr.", "21", 26, 559, 257, 102, 188, 13, 46, 40, 66, 82, 31, 29, 10),
    row("2024-25", "So.", "21", 6, 36, 8, N, N, N, N, N, N, 6, 3, 2, 2),
  ], lines: [
    { date: "2026-03-19", opp: "Obama Academy", result: "W 58-41", line: "14 points in the state final", src: "The Philadelphia Inquirer" },
  ], honors: ["State champion, 2025 and 2026"] },
  "Luke Johnson": { photo: "/photos/players/johnson-l.jpg", seasons: [
    row("2026-27", "Sr.", "23", 2, 4, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0),
    row("2025-26", "Jr.", "23", 6, 19, 16, 6, 9, 2, 3, 2, 2, 6, 1, 1, 2),
  ], lines: [], honors: ["Member of the 2026 PIAA Class 4A championship team"] },
  "Cincere Mate": { photo: "/photos/players/mate.jpg", seasons: [
    row("2026-27", "Jr.", "41", 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
    row("2025-26", "So.", "41", 1, 19, 0, 0, 4, 0, 2, 0, 0, 1, 0, 1, 0),
  ], lines: [], honors: [] },
  "Kaiden Brooks": { seasons: [
    row("2026-27", "So.", "55", 1, 6, 0, 0, 2, 0, 1, 0, 0, 1, 0, 0, 0),
  ], lines: [], honors: [] },
};

// Team leaders for 2026-27, read from the same MaxPreps table.
export const teamLeaders = [
  { label: "Points a game", who: "Jaden Craft", value: "14.8" },
  { label: "Assists a game", who: "Cooper Fairlamb", value: "7.8" },
  { label: "Rebounds a game", who: "Cooper Fairlamb", value: "4.8" },
  { label: "Steals a game", who: "Caleb Tesfaye", value: "2.8" },
  { label: "Blocks a game", who: "James Kaune", value: "1.0" },
  { label: "Three pointers made", who: "Jaden Craft", value: "12" },
];

// The made up stat sheet shown on a page with no published numbers. The name is
// from the stats demo, never a real player, and the panel is labelled Sample.
export const samplePlayer = {
  name: "Avery Sample", num: "1",
  season: [["Points a game", "9.4"], ["Rebounds a game", "3.1"], ["Assists a game", "4.2"], ["Minutes a game", "21.5"]],
  shooting: [["Field goals", "38 of 84", "45%"], ["Three pointers", "14 of 39", "36%"], ["Free throws", "23 of 30", "77%"]],
  hustle: [["Deflections", "31"], ["Charges taken", "4"], ["Floor burns", "12"], ["Plus or minus", "+47"]],
  lastFive: [
    { opp: "Sample Central", line: "12 points, 5 assists, 3 deflections", pm: "+9" },
    { opp: "Demo Valley", line: "7 points, 4 rebounds, 1 charge taken", pm: "+3" },
    { opp: "Example Prep", line: "15 points, 3 threes, 6 assists", pm: "+14" },
    { opp: "Mockup Ridge", line: "4 points, 7 assists, 4 deflections", pm: "+6" },
    { opp: "Standin East", line: "11 points, 2 steals, 2 floor burns", pm: "+11" },
  ],
};
