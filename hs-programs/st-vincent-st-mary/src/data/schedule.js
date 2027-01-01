// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27. Written by _work/convert.py from research/data.json.
// Dates, times and sites: the school's own schedule PDF (Dec 9, 2026). Results through Dec 22 from school
// roundups and MaxPreps. The results of Dec 27, 29 and 31 were read on the MaxPreps schedule page on Jan 1, 2027.
// The shape of a row is explained in the starter kit (TEMPLATE.md, section 4).

export const games = [
  {"iso": "2026-12-01T19:30:00-05:00", "opp": "Shaker Heights", "site": "H", "type": "regular", "result": {"us": 73, "them": 55}},
  {"iso": "2026-12-11T18:00:00-05:00", "opp": "St. Joseph's Prep (PA)", "site": "N", "place": "Philadelphia", "type": "tournament", "event": "Chosen 1's Invitational", "result": {"us": 48, "them": 59}},
  {"iso": "2026-12-19T18:15:00-05:00", "opp": "IMG Academy (FL)", "site": "N", "place": "Columbus Convention Center", "type": "tournament", "event": "Holiday Hoopla", "result": {"us": 65, "them": 56}},
  {"iso": "2026-12-22T19:00:00-05:00", "opp": "Buchtel", "site": "H", "type": "regular", "result": {"us": 81, "them": 53}},
  {"iso": "2026-12-27T16:30:00-05:00", "opp": "Euclid", "site": "N", "place": "Garfield Heights High School", "type": "regular", "result": {"us": 68, "them": 65}},
  {"iso": "2026-12-29T19:00:00-05:00", "opp": "Garfield (Akron)", "site": "A", "type": "regular", "result": {"us": 59, "them": 48}},
  {"iso": "2026-12-31T14:00:00-05:00", "opp": "St. Ignatius", "site": "A", "type": "regular", "result": {"us": 61, "them": 69}},
  {"iso": "2027-01-03T19:00:00-05:00", "opp": "Kenston", "site": "N", "place": "Solon High School", "type": "regular", "tbd": true},
  {"iso": "2027-01-06T19:30:00-05:00", "opp": "Ursuline (Youngstown)", "site": "H", "type": "regular"},
  {"iso": "2027-01-08T19:00:00-05:00", "opp": "Cleveland Central Catholic", "site": "A", "type": "regular"},
  {"iso": "2027-01-12T19:30:00-05:00", "opp": "Chaney (Youngstown)", "site": "H", "type": "regular"},
  {"iso": "2027-01-16T17:00:00-05:00", "opp": "St. Xavier (Cincinnati)", "site": "A", "type": "regular"},
  {"iso": "2027-01-17T12:00:00-05:00", "opp": "Northridge", "site": "N", "place": "James Trent Arena, Kettering", "type": "regular"},
  {"iso": "2027-01-19T19:30:00-05:00", "opp": "McKinley (Canton)", "site": "H", "type": "regular"},
  {"iso": "2027-01-22T19:00:00-05:00", "opp": "Archbishop Hoban", "site": "N", "place": "University of Akron", "type": "regular", "event": "Home game at the University of Akron"},
  {"iso": "2027-01-26T19:30:00-05:00", "opp": "Massillon Washington", "site": "H", "type": "regular"},
  {"iso": "2027-02-02T19:30:00-05:00", "opp": "Lutheran East", "site": "H", "type": "regular"},
  {"iso": "2027-02-06T16:00:00-05:00", "opp": "Archbishop Moeller", "site": "H", "type": "regular"},
  {"iso": "2027-02-09T19:00:00-05:00", "opp": "Padua Franciscan", "site": "A", "type": "regular"},
  {"iso": "2027-02-12T19:00:00-05:00", "opp": "Walsh Jesuit", "site": "A", "type": "regular"},
  {"iso": "2027-02-16T19:30:00-05:00", "opp": "St. Edward", "site": "H", "type": "regular"},
  {"iso": "2027-02-19T19:30:00-05:00", "opp": "GlenOak", "site": "H", "type": "regular"},
];

// No opponent logo files on this site: a clean monogram shows.
export const opponents = {};

export const scheduleNote = "Dates, times and sites are from the school's schedule of December 9, 2026 and can change. Home games are $8 and $6, the Hoban game at the University of Akron $15 and $10, as the school lists them. The state tournament starts February 22, 2027.";
