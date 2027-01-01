// PLAYER PAGES. Written by _work/convert.py from research/data.json (playerStats, records.honors, lastSeason.awards).
// Nobody has published season statistics for 2026-27 (MaxPreps: "Player Stats Not Entered"). The only printed
// lines are single games: the scoring lists of the three AAR Invitational games and three players named in the
// MaxPreps story on the Bartlett game. They are shown as single games, never as averages or totals.
const SRC = "Single games only: the scoring lists GreensboroSports.com printed for the three AAR Invitational games (December 28 to 30, 2026) and the MaxPreps story on the Bartlett game (December 23, 2026). A scoring list names only the players who scored. No season statistics have been published.";
const ONE = "From the scoring lists GreensboroSports.com printed for the three AAR Invitational games (December 28 to 30, 2026). No season statistics have been published.";

export const players = [
  {
    name: "Grant Duggins",
    photo: "",
    honors: ["AAR Invitational MVP (Jim Betts MVP Trophy), December 2026", "PTAC All-Conference, 2025-26", "Most Improved Player, 2025-26 (shared)", "AAR Invitational all-tournament team, December 2025"],
    logTitle: "Single games in print",
    log: [
      { date: "2026-12-23", opp: "Bartlett (Bartlett, Tenn.)", site: "N", res: "W 60-50", pts: 8, reb: 13 },
      { date: "2026-12-28", opp: "New Garden Friends School", site: "N", res: "W 46-38", pts: 11 },
      { date: "2026-12-29", opp: "Caldwell Academy", site: "N", res: "W 50-44", pts: 18 },
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 25 },
    ],
    source: SRC, through: "2026-12-30",
  },
  {
    name: "Andrew Juergens",
    photo: "",
    honors: ["PTAC All-Conference, 2025-26", "Most Improved Player, 2025-26 (shared)"],
    logTitle: "Single games in print",
    log: [
      { date: "2026-12-23", opp: "Bartlett (Bartlett, Tenn.)", site: "N", res: "W 60-50", pts: 16, three: 5 },
      { date: "2026-12-28", opp: "New Garden Friends School", site: "N", res: "W 46-38", pts: 9 },
      { date: "2026-12-29", opp: "Caldwell Academy", site: "N", res: "W 50-44", pts: 9 },
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 15 },
    ],
    source: SRC, through: "2026-12-30",
  },
  {
    name: "Nick Cannon",
    photo: "",
    honors: ["AAR Invitational all-tournament team, December 2026"],
    logTitle: "Single games in print",
    log: [
      { date: "2026-12-28", opp: "New Garden Friends School", site: "N", res: "W 46-38", pts: 10 },
      { date: "2026-12-29", opp: "Caldwell Academy", site: "N", res: "W 50-44", pts: 9 },
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 15 },
    ],
    source: SRC, through: "2026-12-30",
  },
  {
    name: "Mason Robinson",
    photo: "",
    honors: ["PTAC All-Conference, 2025-26"],
    logTitle: "Single games in print",
    log: [
      { date: "2026-12-28", opp: "New Garden Friends School", site: "N", res: "W 46-38", pts: 10 },
      { date: "2026-12-29", opp: "Caldwell Academy", site: "N", res: "W 50-44", pts: 5 },
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 2 },
    ],
    source: SRC, through: "2026-12-30",
  },
  {
    name: "Joey Giant",
    photo: "",
    logTitle: "Single games in print",
    log: [
      { date: "2026-12-28", opp: "New Garden Friends School", site: "N", res: "W 46-38", pts: 3 },
      { date: "2026-12-29", opp: "Caldwell Academy", site: "N", res: "W 50-44", pts: 5 },
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 3 },
    ],
    source: SRC, through: "2026-12-30",
  },
  {
    name: "Carter Motley",
    photo: "",
    logTitle: "Single games in print",
    log: [
      { date: "2026-12-29", opp: "Caldwell Academy", site: "N", res: "W 50-44", pts: 4 },
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 4 },
    ],
    source: SRC, through: "2026-12-30",
  },
  {
    name: "AJ Tenebruso",
    photo: "",
    logTitle: "One game in print",
    log: [
      { date: "2026-12-28", opp: "New Garden Friends School", site: "N", res: "W 46-38", pts: 3 },
    ],
    source: ONE, through: "2026-12-30",
  },
  {
    name: "Micah Gunter",
    photo: "",
    honors: ["PTAC Player of the Year, 2025-26", "PTAC All-Conference, 2025-26", "Team MVP, 2025-26", "AAR Invitational MVP, December 2025", "John Wall Holiday Invitational all-tournament team, December 2025"],
    logTitle: "One game in print",
    log: [
      { date: "2026-12-23", opp: "Bartlett (Bartlett, Tenn.)", site: "N", res: "W 60-50", pts: 13 },
    ],
    source: "One game: the MaxPreps story on the win over Bartlett (December 23, 2026). No season statistics have been published.", through: "2026-12-23",
  },
  {
    name: "Izaiah Drew-King",
    photo: "",
    logTitle: "One game in print",
    log: [
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 2 },
    ],
    source: ONE, through: "2026-12-30",
  },
  {
    name: "Devin Cooper",
    photo: "",
    logTitle: "One game in print",
    log: [
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 2 },
    ],
    source: ONE, through: "2026-12-30",
  },
  {
    name: "Dalon Williams",
    photo: "",
    logTitle: "One game in print",
    log: [
      { date: "2026-12-30", opp: "Dudley", site: "N", res: "W 73-38", pts: 2 },
    ],
    source: ONE, through: "2026-12-30",
  },
];
