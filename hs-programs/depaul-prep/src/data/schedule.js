// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27.
// Built by _work/build/gen1.py from research/data.json (school team page and MaxPreps, read December 25, 2026)
// and brought up to date on January 1, 2027: the four Pontiac Holiday Tournament games come from MaxPreps, the
// Sun-Times scoreboards of December 29 and 30 and the Inside-Booster reports. Times are Central (-06:00).
// The school page prints 66-38 at IC Catholic (other outlets 68-38): the school's own score is used.
export const games = [
  {"iso": "2026-11-23T17:00:00-06:00", "opp": "Phillips", "site": "H", "type": "tournament", "event": "Battle of the Bridge", "result": {"us": 73, "them": 51}},
  {"iso": "2026-11-24T17:00:00-06:00", "opp": "Niles North", "site": "H", "type": "tournament", "event": "Battle of the Bridge", "result": {"us": 67, "them": 52}},
  {"iso": "2026-11-25T18:30:00-06:00", "opp": "Lane Tech", "site": "H", "type": "tournament", "event": "Battle of the Bridge", "result": {"us": 55, "them": 45}},
  {"iso": "2026-11-29T12:00:00-06:00", "opp": "St. Rita", "site": "H", "type": "regular", "result": {"us": 71, "them": 22}},
  {"iso": "2026-12-04T18:00:00-06:00", "opp": "La Salle College HS (PA)", "site": "N", "place": "Benet Academy", "type": "regular", "result": {"us": 47, "them": 51}},
  {"iso": "2026-12-05T14:30:00-06:00", "opp": "St. Joseph's Prep (PA)", "site": "H", "type": "regular", "result": {"us": 35, "them": 54}},
  {"iso": "2026-12-08T18:30:00-06:00", "opp": "Marian Catholic", "site": "H", "type": "regular", "result": {"us": 59, "them": 41}},
  {"iso": "2026-12-11T19:00:00-06:00", "opp": "IC Catholic Prep", "site": "A", "type": "regular", "result": {"us": 66, "them": 38}},
  {"iso": "2026-12-13T12:30:00-06:00", "opp": "Downers Grove North", "site": "N", "place": "Mt. Carmel High School", "type": "regular", "event": "Team Rose Shootout", "result": {"us": 44, "them": 39}},
  {"iso": "2026-12-18T18:30:00-06:00", "opp": "St. Patrick", "site": "H", "conf": true, "type": "regular", "result": {"us": 58, "them": 43}},
  {"iso": "2026-12-19T14:30:00-06:00", "opp": "Maine East", "site": "H", "type": "regular", "result": {"us": 75, "them": 42}},
  {"iso": "2026-12-22T13:30:00-06:00", "opp": "Fenwick", "site": "A", "type": "regular", "result": {"us": 48, "them": 28}},
  {"iso": "2026-12-28T13:00:00-06:00", "opp": "St. Charles North", "site": "N", "place": "Pontiac Township High School", "type": "tournament", "event": "Pontiac Holiday Tournament", "result": {"us": 64, "them": 35}},
  {"iso": "2026-12-29T11:00:00-06:00", "opp": "New Trier", "site": "N", "place": "Pontiac Township High School", "type": "tournament", "event": "Pontiac Holiday Tournament quarterfinal", "result": {"us": 54, "them": 48}},
  {"iso": "2026-12-30T13:00:00-06:00", "opp": "Benet", "site": "N", "place": "Pontiac Township High School", "type": "tournament", "event": "Pontiac Holiday Tournament semifinal", "result": {"us": 39, "them": 43}},
  {"iso": "2026-12-30T19:30:00-06:00", "opp": "Lockport", "site": "N", "place": "Pontiac Township High School", "type": "tournament", "event": "Pontiac Holiday Tournament third place game", "result": {"us": 62, "them": 48}},
  {"iso": "2027-01-08T19:00:00-06:00", "opp": "Joliet Catholic", "site": "A", "place": "Joliet Catholic Academy", "type": "regular"},
  {"iso": "2027-01-09T19:00:00-06:00", "opp": "Leo", "site": "H", "type": "regular", "event": "Steve Pappas Shootout", "tbd": true},
  {"iso": "2027-01-12T18:30:00-06:00", "opp": "Montini", "site": "H", "type": "regular"},
  {"iso": "2027-01-15T19:00:00-06:00", "opp": "St. Laurence", "site": "A", "place": "St. Laurence, Burbank", "conf": true, "type": "regular"},
  {"iso": "2027-01-22T18:30:00-06:00", "opp": "Loyola", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-26T19:00:00-06:00", "opp": "Mt. Carmel", "site": "A", "place": "Mt. Carmel, Chicago", "conf": true, "type": "regular"},
  {"iso": "2027-01-29T18:30:00-06:00", "opp": "Brother Rice", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-02T19:00:00-06:00", "opp": "St. Ignatius", "site": "A", "place": "St. Ignatius, Chicago", "conf": true, "type": "regular"},
  {"iso": "2027-02-05T19:00:00-06:00", "opp": "Benet", "site": "A", "place": "Benet Academy, Lisle", "conf": true, "type": "regular"},
  {"iso": "2027-02-09T18:30:00-06:00", "opp": "St. Francis (Wheaton)", "site": "H", "type": "regular"},
  {"iso": "2027-02-12T18:30:00-06:00", "opp": "Marist", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-13T14:30:00-06:00", "opp": "Christ the King", "site": "A", "place": "Christ the King, Chicago", "type": "regular"},
  {"iso": "2027-02-17T18:30:00-06:00", "opp": "Marshall", "site": "H", "type": "regular"},
];

// No opponent logo files: every opponent shows a monogram.
export const opponents = {};

export const scheduleNote = "Home games are at the Tom Winiecki Gym, 3633 N. California Ave. Dates and times can change. Results through December 30, 2026.";
