// THIS SEASON'S SCHEDULE AND RESULTS, from the school's team page (read Jan. 1, 2027).
// Written by _work/convert1.py from research/data.json. Scores are St. Mary's first.
//   iso tip time with the Eastern offset, opp, site "H" / "A" / "N", place, conf (a game the school calls a
//   Catholic League game), type, event, result { us, them, ot }
export const games = [
  {"iso": "2026-12-04T19:00:00-05:00", "opp": "Redford Thurston", "site": "A", "place": "Thurston High School, Redford", "type": "regular", "result": {"us": 71, "them": 65}},
  {"iso": "2026-12-09T19:00:00-05:00", "opp": "South Lake", "site": "H", "type": "regular", "result": {"us": 76, "them": 62}},
  {"iso": "2026-12-18T19:00:00-05:00", "opp": "Toledo Central Catholic", "site": "A", "place": "Central Catholic High School, Toledo, Ohio", "conf": true, "type": "regular", "result": {"us": 76, "them": 80, "ot": 1}},
  {"iso": "2026-12-19T20:00:00-05:00", "opp": "Pontiac", "site": "N", "place": "Southfield A&T High School", "type": "regular", "event": "D Zone Showcase", "result": {"us": 70, "them": 56}},
  {"iso": "2026-12-22T19:00:00-05:00", "opp": "Warren De La Salle", "site": "H", "conf": true, "type": "regular", "result": {"us": 64, "them": 59}},
  {"iso": "2026-12-27T18:25:00-05:00", "opp": "River Rouge", "site": "N", "place": "Ferndale High School", "type": "regular", "event": "Roundball Classic", "result": {"us": 50, "them": 61}},
  {"iso": "2026-12-28T19:45:00-05:00", "opp": "Plymouth", "site": "N", "place": "Northville High School", "type": "regular", "result": {"us": 55, "them": 23}},
  {"iso": "2027-01-06T19:00:00-05:00", "opp": "Inkster Robichaud", "site": "H", "type": "regular"},
  {"iso": "2027-01-08T19:00:00-05:00", "opp": "Detroit Catholic Central", "site": "H", "type": "regular"},
  {"iso": "2027-01-12T19:00:00-05:00", "opp": "Brother Rice", "site": "A", "place": "Brother Rice High School, Bloomfield Hills", "type": "regular"},
  {"iso": "2027-01-15T19:00:00-05:00", "opp": "Toledo St. John's Jesuit", "site": "A", "place": "St. John's Jesuit High School, Toledo, Ohio", "type": "regular"},
  {"iso": "2027-01-19T19:00:00-05:00", "opp": "Detroit Pershing", "site": "H", "type": "regular"},
  {"iso": "2027-01-21T19:00:00-05:00", "opp": "Dearborn Divine Child", "site": "H", "type": "regular"},
  {"iso": "2027-01-26T19:00:00-05:00", "opp": "Toledo St. Francis de Sales", "site": "H", "type": "regular"},
  {"iso": "2027-01-29T19:00:00-05:00", "opp": "U-D Jesuit", "site": "A", "place": "U-D Jesuit High School, Detroit", "type": "regular"},
  {"iso": "2027-02-03T19:00:00-05:00", "opp": "Flint Elite", "site": "H", "type": "regular"},
];

// Optional logo files for opponents. None here: every opponent shows a monogram.
export const opponents = {};

// One line under the schedule.
export const scheduleNote = "Dates, times and scores are from the school's team page, read January 1, 2027. CHSL marks the two games the school's stories call Catholic League games; the page does not say which of the games ahead count in the league standings. The school calendar also holds dates without an opponent or a time: the Catholic League tournament (quarterfinals February 6 and semifinals February 10 at Marian High School, final February 14 at Calihan Hall), Operation Friendship (February 19) and the MHSAA tournament (districts from February 22 at Bloomfield Hills, regionals from March 2 at West Bloomfield, quarterfinals March 9, semifinals March 12 and the final March 13 at the Breslin Center). Tickets are sold through GoFan and home games are streamed on the NFHS Network.";
