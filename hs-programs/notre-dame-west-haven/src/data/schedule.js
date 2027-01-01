// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27. Written by _work/convert.py from research/data.json.
// Dates, times and sites: the school's own schedule page. The three Connecticut results are the
// school's (87-57 at Wilbur Cross is the school's score; MaxPreps prints 85-57). The four Florida
// results are on MaxPreps only: the school page lists the event only as the Big Shots Tournament in Florida,
// and no source names the city or the gym. Florida is on Eastern time.
// conf marks the eight games against the other Hammonasset Division teams (the SCC's 2026-27
// alignment): the site calls it the division record, never the SCC record.
// Left out: three dates the school lists before opening night with no result (Amistad on Dec. 6,
// East Catholic on Dec. 8, at Ridgefield on Dec. 10). MaxPreps shows them as not played.
export const games = [
  {"iso": "2026-12-15T19:00:00-05:00", "opp": "Wilbur Cross", "site": "A", "type": "regular", "conf": true, "result": {"us": 87, "them": 57}},
  {"iso": "2026-12-18T19:00:00-05:00", "opp": "Staples", "site": "H", "type": "regular", "result": {"us": 68, "them": 49}},
  {"iso": "2026-12-22T19:00:00-05:00", "opp": "Guilford", "site": "H", "type": "regular", "conf": true, "result": {"us": 109, "them": 34}},
  {"iso": "2026-12-28T12:45:00-05:00", "opp": "Sarasota (Fla.)", "site": "N", "place": "Florida", "type": "tournament", "event": "Big Shots Tournament", "result": {"us": 60, "them": 62, "ot": 1}},
  {"iso": "2026-12-29T14:30:00-05:00", "opp": "Suncoast (Fla.)", "site": "N", "place": "Florida", "type": "tournament", "event": "Big Shots Tournament", "result": {"us": 60, "them": 52}},
  {"iso": "2026-12-30T18:00:00-05:00", "opp": "Winter Haven (Fla.)", "site": "N", "place": "Florida", "type": "tournament", "event": "Big Shots Tournament", "result": {"us": 67, "them": 43}},
  {"iso": "2026-12-31T12:30:00-05:00", "opp": "Windermere Prep (Fla.)", "site": "N", "place": "Florida", "type": "tournament", "event": "Big Shots Tournament", "result": {"us": 66, "them": 77}},
  {"iso": "2027-01-05T19:00:00-05:00", "opp": "Hamden", "site": "H", "type": "regular", "conf": true},
  {"iso": "2027-01-08T19:00:00-05:00", "opp": "Xavier", "site": "A", "type": "regular", "conf": true},
  {"iso": "2027-01-12T19:00:00-05:00", "opp": "Hillhouse", "site": "H", "type": "regular"},
  {"iso": "2027-01-14T13:00:00-05:00", "opp": "Central Catholic (Mass.)", "site": "H", "type": "regular"},
  {"iso": "2027-01-18T18:00:00-05:00", "opp": "West Haven", "site": "H", "type": "regular"},
  {"iso": "2027-01-22T19:00:00-05:00", "opp": "Wilbur Cross", "site": "H", "type": "regular", "event": "Stan MacLachlan ’72 Alumni Basketball Knight", "conf": true},
  {"iso": "2027-01-27T19:00:00-05:00", "opp": "Guilford", "site": "A", "type": "regular", "conf": true},
  {"iso": "2027-02-02T19:00:00-05:00", "opp": "Fairfield Prep", "site": "H", "type": "regular"},
  {"iso": "2027-02-05T19:00:00-05:00", "opp": "Hamden", "site": "A", "type": "regular", "conf": true},
  {"iso": "2027-02-09T19:00:00-05:00", "opp": "Xavier", "site": "H", "type": "regular", "conf": true},
  {"iso": "2027-02-12T19:00:00-05:00", "opp": "Hillhouse", "site": "A", "type": "regular"},
  {"iso": "2027-02-16T19:00:00-05:00", "opp": "West Haven", "site": "A", "type": "regular"},
  {"iso": "2027-02-18T19:00:00-05:00", "opp": "Fairfield Prep", "site": "A", "type": "regular"},
];

// Optional logo files for opponents. None used: a monogram shows.
export const opponents = {};

// One line under the schedule.
export const scheduleNote = "Dates, times and sites are from the school's own schedule page. Results through December 31, 2026: the three Connecticut scores are the school's, the four from Florida are from MaxPreps. Dates and times can change.";
