// HONORS (optional page, on when this list has anything in it)
// All state, all league and player of the year picks, one row per player per honor.
// The page groups them by year, builds its filter from the honor names below and
// has a search box over every row.
//   year    the calendar year the season ended
//   name    as printed. The name links to the player page when the player is on this season's roster
//   honor   the kind of honor, spelled the same every time: "All state", "All conference",
//           "Player of the year". Up to six kinds become filter buttons, more become a picker
//   team    "First team", "Honorable mention" ... (optional). When the source's own name says it
//           all ("AP All-State first team"), put that here: it prints alone, not after the kind
//   who     "coach" or "team" for a row that is not a player (Coach of the year, a team award):
//           it is a pick, but it stays out of the count of players
//   by      who picks it, or the class: "Associated Press, Class 5A" (optional)
//   gp, pts, avg   the scoring line printed with the pick (optional)
//   classOf        only when two players share a name (it picks the right face)
// Leave [] to switch the page off.
// PLACEHOLDER rows for a made up program. Replace all of them.

export const honors = [
  { year: 2026, name: "Jordan Example", honor: "Player of the year", team: "", by: "Conference coaches" },
  { year: 2026, name: "Jordan Example", honor: "All state", team: "Second team", by: "State writers, Class 5A" },
  { year: 2026, name: "Riley Placeholder", honor: "All conference", team: "First team", by: "Conference coaches" },
  { year: 2026, name: "Blake Example", honor: "All conference", team: "First team", by: "Conference coaches" },
  { year: 2026, name: "Indy Fixture", honor: "All conference", team: "Second team", by: "Conference coaches" },
  { year: 2025, name: "Jordan Example", honor: "All conference", team: "First team", by: "Conference coaches" },
  { year: 2025, name: "Avery Standin", honor: "All conference", team: "Honorable mention", by: "Conference coaches" },
  { year: 2019, name: "Taylor Proxy", honor: "Player of the year", team: "", by: "State writers, Class 5A" },
  { year: 2019, name: "Taylor Proxy", honor: "All state", team: "First team", by: "State writers, Class 5A" },
  { year: 2019, name: "Taylor Proxy", honor: "All conference", team: "First team", by: "Conference coaches" },
  { year: 2002, name: "Casey Fixture", honor: "All state", team: "First team", by: "State writers" },
  { year: 1987, name: "Morgan Tester", honor: "Player of the year", team: "", by: "State writers" },
  { year: 1987, name: "Morgan Tester", honor: "All state", team: "First team", by: "State writers" },
  { year: 1974, name: "Blake Mockup", honor: "All conference", team: "First team", by: "Conference coaches" },
];

// Sources, years covered and what is missing, in one or two sentences. "" to drop it.
export const honorsNote = "Placeholder: conference picks from the league's own lists, 2019 to 2026. Earlier years are being checked.";
