// PLAYER PAGES. No season statistics are published for any current player: the nine MaxPreps player
// pages and the SI team page were empty on December 25, 2026. What exists are the point totals in
// The Dialog's game stories, which covered four of this season's eight games. They are listed as a
// game log. No averages are worked out from them.

const DIALOG = "Points from The Dialog's game stories. Not every game was covered, so there is no season line or average.";

export const players = [
  {
    name: "Braelin Sosa", photo: "",
    notes: ["Scored 18 points in the season opener, the first Salesianum game played with a shot clock."],
    seasons: [],
    log: [
      { date: "2026-12-30", opp: "La Salle College HS", site: "H", res: "L 54-84", pts: 9 },
      { date: "2026-12-11", opp: "St. Elizabeth", site: "H", res: "W 88-45", pts: 14, note: "Silent Night" },
      { date: "2026-12-01", opp: "Germantown Academy (PA)", site: "H", res: "W 76-65", pts: 18 },
      { date: "2026-02-06", opp: "St. Mark's", site: "A", res: "W 65-59", pts: 11 },
      { date: "2025-12-11", opp: "Wilmington Friends", res: "W 76-38", pts: 12, note: "Silent Night" },
    ],
    source: DIALOG, through: "2026-12-30",
  },
  {
    name: "Benji Thomas", photo: "",
    notes: ["Made four three pointers against Germantown Academy on December 1, 2026."],
    seasons: [],
    log: [
      { date: "2026-12-30", opp: "La Salle College HS", site: "H", res: "L 54-84", pts: 14 },
      { date: "2026-12-09", opp: "Tatnall", site: "A", res: "W 55-51 (OT)", pts: 16 },
      { date: "2026-12-01", opp: "Germantown Academy (PA)", site: "H", res: "W 76-65", pts: 13, three: 4 },
    ],
    source: DIALOG, through: "2026-12-30",
  },
  {
    name: "Kai Abplanalp", photo: "",
    seasons: [],
    log: [
      { date: "2026-12-30", opp: "La Salle College HS", site: "H", res: "L 54-84", pts: 7 },
      { date: "2026-12-09", opp: "Tatnall", site: "A", res: "W 55-51 (OT)", pts: 11 },
      { date: "2026-12-01", opp: "Germantown Academy (PA)", site: "H", res: "W 76-65", pts: 10 },
    ],
    source: DIALOG, through: "2026-12-30",
  },
  {
    name: "Zion Rothwell", photo: "",
    seasons: [],
    log: [
      { date: "2026-12-11", opp: "St. Elizabeth", site: "H", res: "W 88-45", pts: 16, note: "Silent Night" },
      { date: "2025-12-29", opp: "Potomac School (VA)", site: "N", res: "W 60-55", pts: 6, note: "Governors Challenge" },
    ],
    source: DIALOG, through: "2026-12-30",
  },
  {
    name: "Zayden Cammile Murray", photo: "",
    seasons: [],
    log: [
      { date: "2026-12-11", opp: "St. Elizabeth", site: "H", res: "W 88-45", pts: 11, note: "Silent Night" },
    ],
    source: DIALOG, through: "2026-12-30",
  },
  {
    name: "Bowe Reilly", photo: "",
    seasons: [],
    log: [
      { date: "2026-12-30", opp: "La Salle College HS", site: "H", res: "L 54-84", pts: 7, note: "Off the bench" },
    ],
    source: DIALOG, through: "2026-12-30",
  },
];
