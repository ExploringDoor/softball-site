// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27. Written by _work/tools/gen.py from research/data.json.
// Dates, sites and scores: the MaxPreps schedule page (updated Jan. 1, 2027) and the SI high school
// schedule. Tip times are Eastern. The Dec. 8 game at Owensboro Catholic was played on Central time:
// its time carries that offset. Dec. 5 against Ryle: 59-43 as the team's own statistician entered it on
// MaxPreps (SI prints 59-42). The four games of Dec. 19 to 22 are flagged as a tournament on MaxPreps,
// which does not print its name. Two preseason dates in November have no result and are left out.
export const games = [
  {"iso": "2026-12-01T19:00:00-05:00", "opp": "Bethlehem", "site": "H", "type": "regular", "result": {"us": 59, "them": 62}},
  {"iso": "2026-12-04T19:00:00-05:00", "opp": "Notre Dame Academy", "site": "H", "type": "regular", "result": {"us": 50, "them": 40}},
  {"iso": "2026-12-05T12:00:00-05:00", "opp": "Ryle", "site": "H", "type": "regular", "result": {"us": 59, "them": 43}},
  {"iso": "2026-12-08T17:00:00-06:00", "opp": "Owensboro Catholic", "site": "A", "place": "Owensboro", "type": "regular", "result": {"us": 62, "them": 44}},
  {"iso": "2026-12-09T17:30:00-05:00", "opp": "Atherton", "site": "A", "conf": true, "type": "regular", "result": {"us": 80, "them": 13}},
  {"iso": "2026-12-11T19:00:00-05:00", "opp": "Cooper", "site": "A", "place": "Union", "type": "regular", "result": {"us": 76, "them": 66}},
  {"iso": "2026-12-14T18:00:00-05:00", "opp": "Waggener", "site": "H", "conf": true, "type": "regular", "result": {"us": 88, "them": 23}},
  {"iso": "2026-12-19T17:00:00-05:00", "opp": "Nicholas County", "site": "H", "type": "tournament", "result": {"us": 75, "them": 58}},
  {"iso": "2026-12-20T15:30:00-05:00", "opp": "Cooper", "site": "H", "type": "tournament", "result": {"us": 65, "them": 59}},
  {"iso": "2026-12-21T17:00:00-05:00", "opp": "Bethlehem", "site": "A", "place": "Bardstown", "type": "tournament", "result": {"us": 58, "them": 55}},
  {"iso": "2026-12-22T17:00:00-05:00", "opp": "Ryle", "site": "H", "type": "tournament", "result": {"us": 48, "them": 57}},
  {"iso": "2027-01-02T12:45:00-05:00", "opp": "South Laurel", "site": "H", "type": "regular"},
  {"iso": "2027-01-05T18:00:00-05:00", "opp": "DuPont Manual", "site": "H", "type": "regular"},
  {"iso": "2027-01-08T19:00:00-05:00", "opp": "Mercy", "site": "H", "type": "regular"},
  {"iso": "2027-01-12T19:00:00-05:00", "opp": "Spencer County", "site": "A", "place": "Taylorsville", "type": "regular"},
  {"iso": "2027-01-14T19:00:00-05:00", "opp": "Central", "site": "H", "type": "regular"},
  {"iso": "2027-01-17T18:00:00-05:00", "opp": "Assumption", "site": "A", "type": "regular"},
  {"iso": "2027-01-20T19:00:00-05:00", "opp": "North Hardin", "site": "A", "place": "Radcliff", "type": "regular"},
  {"iso": "2027-02-03T18:00:00-05:00", "opp": "Seneca", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-05T19:30:00-05:00", "opp": "North Laurel", "site": "H", "type": "regular"},
  {"iso": "2027-02-06T15:30:00-05:00", "opp": "George Rogers Clark", "site": "A", "place": "Winchester", "type": "regular"},
  {"iso": "2027-02-09T19:30:00-05:00", "opp": "Elizabethtown", "site": "H", "type": "regular"},
  {"iso": "2027-02-12T19:30:00-05:00", "opp": "Simon Kenton", "site": "A", "place": "Independence", "type": "regular"},
  {"iso": "2027-02-16T19:30:00-05:00", "opp": "West Jessamine", "site": "A", "place": "Nicholasville", "type": "regular"},
  {"iso": "2027-02-17T19:00:00-05:00", "opp": "Male", "site": "H", "type": "regular"},
  {"iso": "2027-02-18T19:00:00-05:00", "opp": "Eastern", "site": "H", "type": "regular"},
];

export const opponents = {};

export const scheduleNote = "Dates, tip times and sites as posted on MaxPreps and the SI high school schedule on January 1, 2027. Times are Eastern. Tickets are sold online only through GoFan. District, region and state tournament dates are added when the KHSAA posts them.";
