// THIS SEASON'S SCHEDULE AND RESULTS. Written by _work/convert.py from research/data.json, then
// brought up to date on Jan. 1, 2027 from the MaxPreps schedule: the wins over Franklin (Dec. 26)
// and Northern Valley at Demarest (Dec. 31), and two games that were not on the list a week earlier
// (Jan. 3 at Friends' Central, Feb. 6 at Long Island Lutheran). The Dec. 28 game against DePaul
// Catholic has no result on any page that could be read, so it carries none and stays out of the record.
// Tip times in Arizona are written in Eastern time.
export const games = [
  {"iso": "2026-12-13T17:30:00-05:00", "opp": "Immaculate Heart", "site": "N", "place": "Rutgers Prep, Somerset", "type": "tournament", "event": "NJBCA Tip-Off Classic", "result": {"us": 55, "them": 47}},
  {"iso": "2026-12-18T19:00:00-05:00", "opp": "Evergreen (WA)", "site": "N", "place": "Arizona Athletic Grounds", "type": "tournament", "event": "Nike Tournament of Champions", "result": {"us": 60, "them": 46}},
  {"iso": "2026-12-19T17:00:00-05:00", "opp": "Bolingbrook (IL)", "site": "N", "place": "Arizona Athletic Grounds", "type": "tournament", "event": "Nike Tournament of Champions, quarterfinal", "result": {"us": 52, "them": 23}},
  {"iso": "2026-12-21T14:00:00-05:00", "opp": "Sage Hill (CA)", "site": "N", "place": "Arizona Athletic Grounds", "type": "tournament", "event": "Nike Tournament of Champions, semifinal", "result": {"us": 45, "them": 51}},
  {"iso": "2026-12-22T10:30:00-05:00", "opp": "JSerra (CA)", "site": "N", "place": "Arizona Athletic Grounds", "type": "tournament", "event": "Nike Tournament of Champions, third place game", "result": {"us": 61, "them": 36}},
  {"iso": "2026-12-26T13:00:00-05:00", "opp": "Franklin", "site": "N", "place": "Kennedy High School, Paterson", "type": "tournament", "event": "Holiday Hoopfest", "result": {"us": 76, "them": 43}},
  {"iso": "2026-12-28T18:00:00-05:00", "opp": "DePaul Catholic", "site": "N", "place": "Kennedy High School, Paterson", "type": "tournament", "event": "Holiday Hoopfest"},
  {"iso": "2026-12-31T11:00:00-05:00", "opp": "Northern Valley at Demarest", "site": "A", "type": "regular", "result": {"us": 61, "them": 45}},
  {"iso": "2027-01-03T15:55:00-05:00", "opp": "Friends' Central (PA)", "site": "A", "type": "regular"},
  {"iso": "2027-01-04T18:45:00-05:00", "opp": "Howell", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-07T17:30:00-05:00", "opp": "Rumson-Fair Haven", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-09T14:30:00-05:00", "opp": "Hudson Catholic", "site": "N", "place": "Weequahic High School", "type": "tournament", "event": "Garden State New Year's Ball"},
  {"iso": "2027-01-10T14:00:00-05:00", "opp": "Morris Catholic", "site": "A", "type": "regular"},
  {"iso": "2027-01-12T17:15:00-05:00", "opp": "Trinity Hall", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-01-15T18:30:00-05:00", "opp": "Manasquan", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-01-19T17:30:00-05:00", "opp": "Red Bank Catholic", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-01-21T16:00:00-05:00", "opp": "Howell", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-01-22T18:00:00-05:00", "opp": "Rutgers Prep", "site": "A", "type": "tournament", "event": "More Than a Highlight Showcase"},
  {"iso": "2027-01-24T15:00:00-05:00", "opp": "Bishop Eustace", "site": "N", "place": "Gauchos Gym, Bronx, NY", "type": "tournament", "event": "The Mecca Showcase"},
  {"iso": "2027-01-25T17:30:00-05:00", "opp": "Rumson-Fair Haven", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-01-29T17:30:00-05:00", "opp": "Trinity Hall", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-01T18:45:00-05:00", "opp": "Manasquan", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-04T17:30:00-05:00", "opp": "Red Bank Catholic", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-06T19:00:00-05:00", "opp": "Long Island Lutheran (NY)", "site": "A", "type": "regular"},
];

// Optional logo files for opponents, in public/logos. None: a monogram shows.
export const opponents = {};

// One line under the schedule.
export const scheduleNote = "Results through Dec. 31, 2026. The result of the Dec. 28 game against DePaul Catholic has not been posted. Two January dates differ between published schedules (Hudson Catholic, Jan. 8 or 9, and the second Rumson-Fair Haven game, Jan. 25 or 26), so check before you travel.";
