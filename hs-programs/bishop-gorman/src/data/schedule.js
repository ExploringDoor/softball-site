// THIS SEASON'S SCHEDULE AND RESULTS (2026-27)
// Dates, opponents and scores follow the school's own team page (opened Dec 24, 2026).
// Tip times for games already played and the league flags are from MaxPreps. Neutral
// floors for the first two games and the Christ the King game are from the
// Review-Journal schedule feed. All times are Pacific (-08:00).
//   site "H" home, "A" away, "N" neutral. tbd: true when the time is not posted.

export const games = [
  { iso: "2026-11-27T18:30:00-08:00", opp: "Fairfax (Calif.)", site: "N", place: "Harvard-Westlake, California", type: "regular", result: { us: 81, them: 62 } },
  { iso: "2026-11-28T16:30:00-08:00", opp: "La Mirada (Calif.)", site: "N", place: "St. John Bosco, Bellflower, California", type: "regular", result: { us: 61, them: 65 } },
  { iso: "2026-12-02T19:00:00-08:00", opp: "Reno", site: "A", place: "Reno", type: "tournament", event: "Wild West Shootout", result: { us: 80, them: 62 } },
  { iso: "2026-12-03T19:30:00-08:00", opp: "Christian Brothers (Calif.)", site: "N", type: "tournament", event: "Wild West Shootout", result: { us: 81, them: 38 } },
  { iso: "2026-12-04T19:30:00-08:00", opp: "Bishop Manogue", site: "N", type: "tournament", event: "Wild West Shootout", result: { us: 51, them: 35 } },
  { iso: "2026-12-05T13:30:00-08:00", opp: "Spanish Springs", site: "A", place: "Bishop Manogue, Reno", type: "tournament", event: "Wild West Shootout", result: { us: 76, them: 42 } },
  { iso: "2026-12-08T19:00:00-08:00", opp: "Faith Lutheran", site: "H", type: "regular", result: { us: 69, them: 37 } },
  { iso: "2026-12-12T12:00:00-08:00", opp: "Christ the King (N.Y.)", site: "N", place: "Phoenix, Arizona", type: "regular", tbd: true, result: { us: 89, them: 60 } },
  { iso: "2026-12-18T18:00:00-08:00", opp: "Parkrose (Ore.)", site: "H", type: "tournament", event: "Tarkanian Classic", result: { us: 93, them: 61 } },
  { iso: "2026-12-19T18:30:00-08:00", opp: "Arcadia (Calif.)", site: "H", type: "tournament", event: "Tarkanian Classic", result: { us: 76, them: 65 } },
  { iso: "2026-12-21T17:00:00-08:00", opp: "Centennial (Corona, Calif.)", site: "H", type: "tournament", event: "Tarkanian Classic semifinal", result: { us: 63, them: 61 } },
  { iso: "2026-12-22T16:00:00-08:00", opp: "Bishop O'Connell (Va.)", site: "H", type: "tournament", event: "Tarkanian Classic final", result: { us: 59, them: 54 } },
  { iso: "2027-01-07T18:30:00-08:00", opp: "Legacy", site: "H", type: "regular" },
  { iso: "2027-01-08T18:30:00-08:00", opp: "Mojave", site: "A", place: "Mojave High School, North Las Vegas", conf: true, type: "regular" },
  { iso: "2027-01-11T18:30:00-08:00", opp: "DPAC Nevada", site: "H", type: "regular" },
  { iso: "2027-01-12T19:00:00-08:00", opp: "Desert Pines", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-14T12:00:00-08:00", opp: "Opponent TBA", site: "N", place: "Springfield, Missouri", type: "tournament", event: "Bass Pro Tournament", tbd: true },
  { iso: "2027-01-15T12:00:00-08:00", opp: "Opponent TBA", site: "N", place: "Springfield, Missouri", type: "tournament", event: "Bass Pro Tournament", tbd: true },
  { iso: "2027-01-16T12:00:00-08:00", opp: "Opponent TBA", site: "N", place: "Springfield, Missouri", type: "tournament", event: "Bass Pro Tournament", tbd: true },
  { iso: "2027-01-22T19:30:00-08:00", opp: "Mater Dei (Calif.)", site: "A", place: "Mater Dei, Santa Ana, California", type: "regular" },
  { iso: "2027-01-23T14:00:00-08:00", opp: "Roosevelt (Calif.)", site: "N", place: "Site not posted", type: "regular" },
  { iso: "2027-01-26T18:30:00-08:00", opp: "Liberty", site: "A", place: "Liberty High School, Henderson", conf: true, type: "regular" },
  { iso: "2027-01-29T19:00:00-08:00", opp: "Coronado", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-03T18:30:00-08:00", opp: "Sierra Vista", site: "A", place: "Sierra Vista High School, Las Vegas", conf: true, type: "regular" },
  { iso: "2027-02-05T19:00:00-08:00", opp: "Arbor View", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-09T19:00:00-08:00", opp: "Centennial", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-11T18:30:00-08:00", opp: "DPAC Nevada", site: "A", place: "DPAC Nevada, Las Vegas", conf: true, type: "regular" },
];

// No opponent logos are used.
export const opponents = {};

export const scheduleNote = "Dates, opponents and scores as posted on the school's team page on December 24, 2026. Dates and times can change. Bass Pro Tournament opponents and times had not been posted.";
