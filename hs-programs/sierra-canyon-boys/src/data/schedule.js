// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27.
// Dates, times, sites and scores from the school's own team schedule feed; MaxPreps agrees on every score.
// Written by _work/gen.py from research/data.json: change a result there or in _work/later-results.json.
//   iso carries the offset of the place the game is played: Pacific -08:00, Arizona -07:00 (Dec. 12),
//   Central -06:00 for the two games in Tennessee (the school prints the times without a zone).
export const games = [
  {iso: "2026-11-18T19:30:00-08:00", opp: "AGBU", site: "H", type: "regular", result: {us: 65, them: 21}},
  {iso: "2026-11-20T19:30:00-08:00", opp: "El Camino Real", site: "H", type: "regular", result: {us: 82, them: 28}},
  {iso: "2026-11-24T19:00:00-08:00", opp: "Santa Monica", site: "H", type: "regular", result: {us: 73, them: 48}},
  {iso: "2026-11-28T19:00:00-08:00", opp: "Campbell Hall", site: "H", type: "regular", result: {us: 89, them: 41}},
  {iso: "2026-12-04T16:30:00-08:00", opp: "Archbishop Stepinac (N.Y.)", site: "N", type: "regular", result: {us: 73, them: 58}},
  {iso: "2026-12-05T17:15:00-08:00", opp: "Wheeler (Ga.)", site: "N", type: "regular", result: {us: 69, them: 58}},
  {iso: "2026-12-10T18:00:00-08:00", opp: "Milken", site: "H", type: "regular", result: {us: 67, them: 29}},
  {iso: "2026-12-12T20:00:00-07:00", opp: "Millennium (Ariz.)", site: "A", type: "regular", result: {us: 70, them: 67}},
  {iso: "2026-12-16T19:00:00-08:00", opp: "St. Bernard", site: "H", type: "regular", result: {us: 75, them: 37}},
  {iso: "2026-12-22T19:00:00-08:00", opp: "Mater Dei", site: "N", type: "regular", event: "Trinity-Mission League Challenge", result: {us: 85, them: 68}},
  {iso: "2026-12-28T18:00:00-08:00", opp: "Valencia", site: "H", type: "regular", result: {us: 68, them: 60}},
  {iso: "2026-12-29T19:30:00-08:00", opp: "Sylmar", site: "H", type: "regular", result: {us: 88, them: 34}},
  {iso: "2027-01-01T20:00:00-06:00", opp: "Collierville (Tenn.)", site: "A", type: "regular"},
  {iso: "2027-01-02T20:30:00-06:00", opp: "Bartlett (Tenn.)", site: "N", type: "regular"},
  {iso: "2027-01-06T19:00:00-08:00", opp: "St. Francis", site: "A", place: "St. Francis, La Canada Flintridge", conf: true, type: "regular"},
  {iso: "2027-01-08T19:00:00-08:00", opp: "Notre Dame (Sherman Oaks)", site: "A", place: "Notre Dame High School, Sherman Oaks", conf: true, type: "regular"},
  {iso: "2027-01-12T19:00:00-08:00", opp: "Loyola", site: "H", conf: true, type: "regular"},
  {iso: "2027-01-14T19:00:00-08:00", opp: "Bishop Alemany", site: "H", conf: true, type: "regular"},
  {iso: "2027-01-16T20:30:00-08:00", opp: "Francis Parker", site: "N", type: "regular"},
  {iso: "2027-01-20T19:00:00-08:00", opp: "Harvard-Westlake", site: "A", place: "Harvard-Westlake, Studio City", conf: true, type: "regular"},
  {iso: "2027-01-22T19:00:00-08:00", opp: "Crespi", site: "A", place: "Crespi High School, Encino", conf: true, type: "regular"},
  {iso: "2027-01-26T19:00:00-08:00", opp: "Chaminade", site: "H", conf: true, type: "regular"},
];

export const opponents = {};

export const scheduleNote = "Times as the school and MaxPreps list them. The two games against Tennessee teams are given in Central time; neither list prints a zone. The Mission League Tournament follows on Jan. 28 and 30 and Feb. 1 and 3; pairings are not set.";
