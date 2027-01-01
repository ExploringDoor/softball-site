// THE SEASON THAT JUST ENDED, game by game.
// Built from research/data.json by _work/convert.py: the 28 games MaxPreps has a score for, and the one it lists without.
// Scores are Don Bosco first. A game MaxPreps prints as "vs" carries no site.

export const lastSeason = {
  season: "2025-26",
  summary: [
    "The 2025-26 Ironmen went 5-2 in the Big North United on MaxPreps, second in the division, with the February 17 game at DePaul Catholic listed without a score.",
    "They were the No. 7 seed in the Bergen County Jamboree and lost the quarterfinal 45-39 to Tenafly. In the state tournament they beat St. Joseph Regional 71-30 and Hudson Catholic 48-38, then lost the North Non-Public A semifinal 53-47 at Seton Hall Prep on March 5.",
    "MaxPreps lists two games on January 13, 2026. Both are shown as printed.",
  ],
  honors: [],
  // As Central Jersey Sports Radio printed them on Dec. 10, 2026.
  leaders: [
    { label: "Points per game", who: "JP Skoric", value: "17" },
    { label: "Blocks", who: "JP Skoric", value: "38" },
    { label: "Three pointers made", who: "Antonio Tristani", value: "22" },
  ],
  games: [
    { date: "2025-12-13", opp: "Montgomery", us: 47, them: 66 },
    { date: "2025-12-17", opp: "Northern Highlands", us: 79, them: 71 },
    { date: "2025-12-19", opp: "Teaneck", site: "A", us: 59, them: 70 },
    { date: "2025-12-20", opp: "Rutgers Prep", us: 60, them: 70 },
    { date: "2025-12-27", opp: "Frederick Douglass (Ky.)", site: "A", us: 56, them: 59 },
    { date: "2025-12-29", opp: "James Island (S.C.)", us: 59, them: 43 },
    { date: "2025-12-30", opp: "Forsyth Country Day (N.C.)", us: 66, them: 73 },
    { date: "2026-01-03", opp: "Gill St. Bernard's", us: 58, them: 65 },
    { date: "2026-01-06", opp: "Bergen Catholic", site: "A", us: 36, them: 60, tag: "Big North United" },
    { date: "2026-01-08", opp: "Paramus Catholic", us: 66, them: 46, tag: "Big North United" },
    { date: "2026-01-10", opp: "St. Peter's Prep", us: 38, them: 48 },
    { date: "2026-01-13", opp: "Eastside (Paterson)", us: 83, them: 54 },
    { date: "2026-01-13", opp: "Marist (Ill.)", site: "A", us: 59, them: 60 },
    { date: "2026-01-14", opp: "Pascack Valley", us: 67, them: 23 },
    { date: "2026-01-17", opp: "Paul VI", site: "A", us: 49, them: 51 },
    { date: "2026-01-20", opp: "St. Joseph Regional", site: "A", us: 65, them: 46, tag: "Big North United" },
    { date: "2026-01-22", opp: "DePaul Catholic", site: "A", us: 56, them: 52, tag: "Big North United" },
    { date: "2026-01-27", opp: "Ramapo", us: 66, them: 46 },
    { date: "2026-01-31", opp: "Ramapo", us: 63, them: 48 },
    { date: "2026-02-03", opp: "Bergen Catholic", us: 54, them: 72, tag: "Big North United" },
    { date: "2026-02-05", opp: "Paramus Catholic", site: "A", us: 61, them: 44, tag: "Big North United" },
    { date: "2026-02-08", opp: "Tenafly", site: "N", us: 39, them: 45, tag: "Bergen County Jamboree quarterfinal", top: "JP Skoric 11" },
    { date: "2026-02-10", opp: "Iona Prep (N.Y.)", us: 83, them: 55 },
    { date: "2026-02-12", opp: "Passaic", site: "A", us: 72, them: 46 },
    { date: "2026-02-17", opp: "DePaul Catholic", site: "A", tag: "Big North United" },
    { date: "2026-02-19", opp: "St. Joseph Regional", site: "A", us: 56, them: 20, tag: "Big North United" },
    { date: "2026-02-26", opp: "St. Joseph Regional", us: 71, them: 30, tag: "State tournament" },
    { date: "2026-03-02", opp: "Hudson Catholic", us: 48, them: 38, tag: "State tournament" },
    { date: "2026-03-05", opp: "Seton Hall Prep", site: "A", us: 47, them: 53, tag: "North Non-Public A semifinal" },
  ],
};
