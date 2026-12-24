// PLAYER PAGES: what is published about each 2026-27 varsity player.
// Keyed by the name exactly as it is spelled in roster.js.
// Only numbers a source printed. Nothing here is estimated.
//   photo        a portrait, only when a picture from the school or the team
//                itself proves who it is (see photoFrom)
//   more         extra proven photos for the player page
//   notes        short facts and honors, each from research/REPORT.md
//   seasons      season averages as published: { season, cls, ppg, rpg, apg, spg, bpg, source }
//   career       career totals as published
//   log          games where a story printed her numbers: { date, opp, res, pts, reb, ast, stl, blk, note, src }
//   source       one line under the tables: where the numbers came from and through what date
// A player with no entry, or no seasons and no log, gets the bio, the team's
// results and the labelled sample panel. Players in the classes of 2030 and
// 2031 (minimal: true) get name, class and position only, and no photo.

export const players = {
  "Jordyn Palmer": {
    photo: "/photos/players/jordyn-palmer.jpg",
    photoFrom: "Westtown School signing day photo, fall 2026",
    more: [
      { src: "/photos/palmer-1000-points.jpg", w: 1600, h: 1067, caption: "1,000 career points as a sophomore, 2024-25 (school photo)" },
      { src: "/photos/players/jordyn-palmer-2025.jpg", w: 400, h: 500, caption: "Game day portrait, February 2025 (team Instagram)" },
      { src: "/photos/all-league-2024.jpg", w: 900, h: 931, caption: "All-League first team as a freshman, with Savannah Curry, 2024 (school photo)" },
      { src: "/photos/all-league-2026.jpg", w: 650, h: 700, caption: "Friends Schools League honors at the 2025-26 winter awards: Jordyn Palmer, Jada Lynch, Ashley Kreiger and Atlee Vanesko (school photo)" },
      { src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 20, sixth from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" },
    ],
    notes: [
      "Signed with South Carolina (November 2026)",
      "Gatorade Pennsylvania Player of the Year: 2024, 2025, 2026",
      "MaxPreps Pennsylvania Player of the Year: 2025, 2026",
      "Miss Pennsylvania Basketball, 2026",
      "Four time PAISAA First Team All-State",
      "FSL All-League first team as an eighth grader (2023) and as a freshman (2024); honored by the league again in 2026",
      "USA Basketball gold medals: 2024 FIBA U17 World Cup, 2026 FIBA U18 AmeriCup (tournament MVP)",
      "1,000 career points as a sophomore (2024-25)",
      "On varsity since eighth grade: three state titles, four league titles",
    ],
    career: [{ label: "Career points", value: "1,746" }, { label: "Career rebounds", value: "894" }],
    careerNote: "Through the end of her junior season (Gatorade, March 2026). Her stated goals for this season: a state title and 2,000 points.",
    seasons: [
      { season: "2025-26", cls: "Jr.", ppg: 23.2, rpg: 13.2, apg: 6.4, spg: 3.3, bpg: 2.5, source: "Gatorade" },
      { season: "2024-25", cls: "So.", ppg: 21.6, rpg: 10.5, apg: 5.8, spg: 2.6, bpg: 3.1, source: "Inquirer" },
      { season: "2023-24", cls: "Fr.", ppg: 17.7, rpg: 11.3, apg: 5.8, spg: 3.2, bpg: 4.2, source: "Inquirer" },
    ],
    seasonsNote: "No averages were published for 2022-23, her eighth grade season on varsity.",
    log: [
      { date: "2026-12-11", opp: "St. James Performance Academy", res: "L 36-44", pts: 18, reb: 10, note: "Chosen 1's Invitational", src: "Inquirer" },
      { date: "2026-02-27", opp: "Friends' Central", res: "L 54-62", pts: 27, note: "PAISAA final", src: "Inquirer" },
      { date: "2026-02-13", opp: "Friends' Central", res: "W 53-46", pts: 19, note: "FSL final", src: "Inquirer" },
      { date: "2026-01-29", opp: "at Friends' Central", res: "W 77-50", pts: 25, src: "Philadelphia Sports Digest" },
      { date: "2025-03-02", opp: "Friends' Central", res: "W 71-47", pts: 26, note: "PAISAA final", src: "Inquirer" },
      { date: "2025-02-07", opp: "Friends' Central", res: "W 82-51", pts: 34, note: "FSL final", src: "Inquirer" },
      { date: "2024-11-30", opp: "at Audenried", res: "W 85-58", pts: 32, src: "Inquirer" },
      { date: "2024-02-23", opp: "Academy of Notre Dame de Namur", res: "W 66-41", pts: 16, note: "PAISAA semifinal", src: "City of Basketball Love" },
      { date: "2024-02-09", opp: "Friends' Central", res: "W 64-33", pts: 21, reb: 12, ast: 4, blk: 4, note: "FSL final", src: "City of Basketball Love" },
      { date: "2024-02-06", opp: "Shipley", res: "W 88-44", pts: 27, note: "FSL semifinal", src: "Philadelphia Sports Digest" },
      { date: "2024-01-26", opp: "George School", res: "W 72-50", pts: 26, src: "Philadelphia Sports Digest" },
      { date: "2024-01-23", opp: "Germantown Friends", res: "W 55-21", pts: 11, src: "Philadelphia Sports Digest" },
      { date: "2024-01-21", opp: "Archbishop Wood", res: "W 58-30", pts: 21, note: "Game MVP, Play by Play Classic", src: "Philadelphia Sports Digest" },
      { date: "2024-01-05", opp: "Friends' Central", res: "W 77-18", pts: 23, src: "Philadelphia Sports Digest" },
      { date: "2023-03-31", opp: "Montverde Academy", res: "L 51-58", pts: 16, note: "GEICO Nationals semifinal", src: "Inquirer" },
      { date: "2023-02-26", opp: "Penn Charter", res: "W 74-54", pts: 13, note: "PAISAA final", src: "Inquirer" },
      { date: "2023-02-10", opp: "Friends' Central", res: "W 75-35", pts: 19, reb: 7, stl: 5, blk: 2, note: "FSL final", src: "City of Basketball Love" },
      { date: "2023-01-21", opp: "Paul VI", res: "L 69-72 (OT)", pts: 31, reb: 13, blk: 4, note: "As an eighth grader", src: "Inquirer" },
    ],
    source: "Sources: Gatorade (March 13, 2026), The Philadelphia Inquirer, City of Basketball Love and Philadelphia Sports Digest game stories. Only games where a story printed her line are listed. Through Dec. 11, 2026.",
  },
  "Ishana Sundararajan": {
    photo: "/photos/players/ishana-sundararajan-2026.jpg",
    photoFrom: "Team Instagram game day post, Dec. 21, 2026 (No. 5)",
    more: [
      { src: "/photos/players/ishana-sundararajan.jpg", w: 400, h: 500, caption: "Game day portrait, February 2025 (team Instagram)" },
      { src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 5, fifth from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" },
    ],
    notes: ["On varsity since 2024-25"],
    log: [
      { date: "2026-01-29", opp: "at Friends' Central", res: "W 77-50", pts: 13, note: "Off the bench, with three 3 pointers", src: "Philadelphia Sports Digest" },
    ],
    source: "Source: Philadelphia Sports Digest game story (Feb. 2, 2026). It is the only game where a story printed her line. Through Dec. 24, 2026.",
  },
  "Ashley Kreiger": {
    photo: "/photos/players/ashley-kreiger.jpg",
    photoFrom: "Westtown School signing day photo, fall 2026",
    more: [
      { src: "/photos/all-league-2026.jpg", w: 650, h: 700, caption: "Friends Schools League honors at the 2025-26 winter awards: Jordyn Palmer, Jada Lynch, Ashley Kreiger and Atlee Vanesko (school photo)" },
      { src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 3, seventh from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" },
    ],
    notes: ["Signed with Virginia Tech (November 2026)", "Honored by the Friends Schools League at the 2025-26 winter awards", "A starter in 2025-26 (Philadelphia Sports Digest)"],
  },
  "Lara Csaplar-Nagy": {
    photo: "/photos/players/lara-csaplar-nagy.jpg",
    photoFrom: "Westtown School signing day photo, fall 2026",
    more: [
      { src: "/photos/players/lara-csaplar-nagy-2026.jpg", w: 400, h: 500, caption: "Game day portrait, Dec. 6, 2026 (team Instagram, No. 24)" },
      { src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 24, ninth from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" },
    ],
    notes: ["Signed with Charleston (November 2026)", "A starter in 2025-26 (Philadelphia Sports Digest)"],
  },
  "Maura Wiggers": {
    photo: "/photos/players/maura-wiggers.jpg",
    photoFrom: "Team Instagram game day post, Dec. 18, 2026 (No. 12)",
    more: [{ src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 12, second from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" }],
    notes: ["On varsity since eighth grade in 2022-23 (Inquirer, February 2023)"],
  },
  // The next three portraits are cut from the 2026-27 team photo and are small,
  // so the page shows them at a smaller size (photoSmall).
  "Trinity Ingram": {
    photo: "/photos/players/trinity-ingram.jpg", photoSmall: true,
    photoFrom: "2026-27 team photo, team Instagram, Dec. 23, 2026 (No. 23)",
    more: [{ src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 23, fourth from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" }],
    notes: ["On varsity since 2024-25"],
  },
  "Radhi Sundararajan": {
    photo: "/photos/players/radhi-sundararajan.jpg", photoSmall: true,
    photoFrom: "2026-27 team photo, team Instagram, Dec. 23, 2026 (No. 14)",
    more: [{ src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 14, twelfth from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" }],
    notes: ["On varsity since 2024-25"],
  },
  "Venessa Kostic": {
    photo: "/photos/players/venessa-kostic.jpg", photoSmall: true,
    photoFrom: "2026-27 team photo, team Instagram, Dec. 23, 2026 (No. 1)",
    more: [{ src: "/photos/team-2026-27.jpg", w: 1060, h: 306, caption: "No. 1, eighth from the left in the 2026-27 team photo (team Instagram, Dec. 23, 2026)" }],
  },
  "Raina Sundararajan": { minimal: true },
  "Alana Williams": { minimal: true },
  "Lilah Witherspoon": { minimal: true },
  "Cora Lausch": { minimal: true },
};

// Team leaders with published numbers. Shown on the roster page.
export const leaders = {
  season: "2025-26",
  note: "The only season averages any source has published are Jordyn Palmer's. Nothing has been published for 2026-27 yet.",
  rows: [
    { label: "Points per game", who: "Jordyn Palmer", value: "23.2" },
    { label: "Rebounds per game", who: "Jordyn Palmer", value: "13.2" },
    { label: "Assists per game", who: "Jordyn Palmer", value: "6.4" },
    { label: "Steals per game", who: "Jordyn Palmer", value: "3.3" },
    { label: "Blocks per game", who: "Jordyn Palmer", value: "2.5" },
  ],
  source: "Source: Gatorade Player of the Year release, March 13, 2026.",
};
