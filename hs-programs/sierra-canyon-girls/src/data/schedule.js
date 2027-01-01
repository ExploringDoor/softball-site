// THIS SEASON'S SCHEDULE AND RESULTS. Written by _work/convert.py from research/data.json (MaxPreps, read Jan. 1, 2027,
// plus the Dec. 29 win over Camas from The Columbian's box score, which MaxPreps does not list).
// Times are Pacific, except the three games in Honolulu, which carry Hawaii time.
export const games = [
  { iso: "2026-11-20T20:30:00-08:00", opp: "Sage Hill", type: "regular", result: { us: 58, them: 48 } },
  { iso: "2026-11-21T19:00:00-08:00", opp: "Crossroads", site: "A", type: "regular", result: { us: 90, them: 55 } },
  { iso: "2026-11-24T17:30:00-08:00", opp: "Buchanan", site: "N", type: "regular", result: { us: 79, them: 55 } },
  { iso: "2026-12-05T17:00:00-08:00", opp: "Windward", site: "N", place: "Burroughs High School, Burbank", type: "tournament", event: "Mission Gold Coast Showcase, championship game", result: { us: 66, them: 83 } },
  { iso: "2026-12-07T18:00:00-08:00", opp: "Bullis (Maryland)", site: "H", type: "regular", result: { us: 53, them: 68 } },
  { iso: "2026-12-10T20:00:00-10:00", opp: "Moanalua", site: "N", place: "Honolulu, Hawaii", type: "tournament", event: "'Iolani Classic", result: { us: 81, them: 42 } },
  { iso: "2026-12-11T20:00:00-10:00", opp: "'Iolani", site: "A", place: "Honolulu, Hawaii", type: "tournament", event: "'Iolani Classic, semifinal", result: { us: 50, them: 40 } },
  { iso: "2026-12-12T20:00:00-10:00", opp: "South Shore (New York)", site: "N", place: "Honolulu, Hawaii", type: "tournament", event: "'Iolani Classic, final", result: { us: 60, them: 40 } },
  { iso: "2026-12-18T19:00:00-08:00", opp: "Central East", site: "N", place: "Las Vegas, Nevada", type: "tournament", event: "Tarkanian Classic", result: { us: 65, them: 40 } },
  { iso: "2026-12-19T18:00:00-08:00", opp: "DPAC Nevada", site: "N", place: "Las Vegas, Nevada", type: "tournament", event: "Tarkanian Classic", result: { us: 66, them: 43 } },
  { iso: "2026-12-21T18:30:00-08:00", opp: "Bishop Gorman", site: "N", place: "Las Vegas, Nevada", type: "tournament", event: "Tarkanian Classic", result: { us: 60, them: 59 } },
  { iso: "2026-12-22T12:00:00-08:00", opp: "Highland (Idaho)", site: "N", place: "Las Vegas, Nevada", type: "tournament", event: "Tarkanian Classic", result: { us: 62, them: 50 } },
  { iso: "2026-12-28T13:30:00-08:00", opp: "Bellevue (Washington)", site: "N", place: "Portland, Oregon", type: "tournament", event: "POA Holiday Classic", result: { us: 66, them: 60 } },
  { iso: "2026-12-29T12:00:00-08:00", opp: "Camas (Washington)", site: "N", place: "Franklin High School, Portland, Oregon", type: "tournament", event: "POA Holiday Classic", tbd: true, result: { us: 74, them: 33 } },
  { iso: "2026-12-30T19:00:00-08:00", opp: "Tualatin (Oregon)", site: "N", place: "Franklin High School, Portland, Oregon", type: "tournament", event: "POA Holiday Classic, Platinum bracket final", result: { us: 51, them: 59 } },
  { iso: "2027-01-05T18:00:00-08:00", opp: "Harvard-Westlake", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-07T18:00:00-08:00", opp: "Bishop Alemany", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-13T18:00:00-08:00", opp: "Louisville (Woodland Hills)", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-15T18:00:00-08:00", opp: "Chaminade", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-18T19:00:00-08:00", opp: "Long Island Lutheran (New York)", site: "N", type: "regular", tbd: true },
  { iso: "2027-01-19T18:00:00-08:00", opp: "Notre Dame (Sherman Oaks)", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-21T18:00:00-08:00", opp: "Harvard-Westlake", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-23T18:00:00-08:00", opp: "Bishop Alemany", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-27T18:00:00-08:00", opp: "Louisville (Woodland Hills)", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-29T18:00:00-08:00", opp: "Chaminade", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-02T18:00:00-08:00", opp: "Notre Dame (Sherman Oaks)", site: "A", conf: true, type: "regular" },
];

export const opponents = {};

export const scheduleNote = "Dates and times are the ones MaxPreps lists and can change. MaxPreps also lists a tournament game with Centennial (Corona) on Jan. 23, the day of the league game at Bishop Alemany: one of the two will move. The place and the time zone of the Jan. 18 game with Long Island Lutheran are not posted. The Dec. 29 win over Camas is from The Columbian's box score.";
