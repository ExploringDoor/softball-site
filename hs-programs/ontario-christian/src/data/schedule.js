// THIS SEASON'S SCHEDULE AND RESULTS, from the school's own schedule page. Each time is the clock the source
// prints. The school page and MaxPreps print no time zone, so the offset is the zone of the gym: Pacific
// unless the row has zone. Memphis Hoopfest (Collierville and Bartlett, Tennessee) is Central, the Hoophall
// Classic (Springfield, Massachusetts) is Eastern. zone is printed after the time.

export const games = [
  {"iso": "2026-11-17T19:00:00-08:00", "opp": "Rancho Christian", "site": "H", "type": "regular", "result": {"us": 111, "them": 26}},
  {"iso": "2026-11-20T19:30:00-08:00", "opp": "North Crowley (Texas)", "site": "N", "type": "tournament", "event": "Childress Invitational", "result": {"us": 79, "them": 32}},
  {"iso": "2026-11-21T19:30:00-08:00", "opp": "Putnam City North (Oklahoma)", "site": "N", "type": "tournament", "event": "Childress Invitational", "result": {"us": 77, "them": 41}},
  {"iso": "2026-11-27T17:00:00-08:00", "opp": "Lancaster (Texas)", "site": "N", "type": "tournament", "event": "Thanksgiving Hoopfest", "result": {"us": 82, "them": 55}},
  {"iso": "2026-11-28T18:30:00-08:00", "opp": "Duncanville (Texas)", "site": "N", "type": "tournament", "event": "Thanksgiving Hoopfest", "result": {"us": 99, "them": 41}},
  {"iso": "2026-12-04T20:30:00-08:00", "opp": "Proctor (Minnesota)", "site": "N", "type": "tournament", "event": "Winter Rise Invitational", "result": {"us": 100, "them": 65}},
  {"iso": "2026-12-05T20:00:00-08:00", "opp": "Hopkins (Minnesota)", "site": "N", "type": "tournament", "event": "Winter Rise Invitational", "result": {"us": 97, "them": 56}},
  {"iso": "2026-12-09T20:00:00-08:00", "opp": "Bullis (Maryland)", "site": "H", "type": "regular", "result": {"us": 74, "them": 55}},
  {"iso": "2026-12-11T16:30:00-08:00", "opp": "Lone Peak (Utah)", "site": "N", "type": "tournament", "event": "Holiday Hoopfest", "place": "Salt Lake City", "result": {"us": 69, "them": 54}},
  {"iso": "2026-12-12T13:30:00-08:00", "opp": "Westlake (Utah)", "site": "N", "type": "tournament", "event": "Holiday Hoopfest", "place": "Salt Lake City", "result": {"us": 77, "them": 34}},
  {"iso": "2026-12-15T19:00:00-08:00", "opp": "Windward", "site": "A", "type": "regular", "result": {"us": 57, "them": 53}},
  {"iso": "2026-12-18T17:00:00-08:00", "opp": "Northfield (Colorado)", "site": "N", "type": "tournament", "event": "Nike Tournament of Champions", "result": {"us": 84, "them": 45}},
  {"iso": "2026-12-19T15:00:00-08:00", "opp": "Monsignor Scanlan (New York)", "site": "N", "type": "tournament", "event": "Nike Tournament of Champions", "result": {"us": 50, "them": 54}},
  {"iso": "2026-12-21T15:00:00-08:00", "opp": "Windward", "site": "N", "type": "tournament", "event": "Nike Tournament of Champions", "result": {"us": 52, "them": 45}},
  {"iso": "2026-12-22T17:30:00-08:00", "opp": "Mater Dei", "site": "N", "type": "tournament", "event": "Nike Tournament of Champions", "result": {"us": 56, "them": 47}},
  {"iso": "2026-12-26T18:00:00-08:00", "opp": "Mission Hills", "site": "H", "type": "tournament", "event": "Knight Time Classic", "result": {"us": 83, "them": 61}},
  {"iso": "2026-12-28T19:30:00-08:00", "opp": "Aquinas", "site": "H", "type": "tournament", "event": "Knight Time Classic", "result": {"us": 77, "them": 39}},
  {"iso": "2026-12-29T19:30:00-08:00", "opp": "Sage Hill", "site": "H", "type": "tournament", "event": "Knight Time Classic", "result": {"us": 74, "them": 60}},
  {"iso": "2026-12-30T19:30:00-08:00", "opp": "Redondo Union", "site": "H", "type": "tournament", "event": "Knight Time Classic", "result": {"us": 64, "them": 40}},
  {"iso": "2027-01-01T18:30:00-06:00", "zone": "CT", "opp": "Collierville (Tennessee)", "site": "N", "type": "tournament", "event": "Memphis Hoopfest"},
  {"iso": "2027-01-02T19:00:00-06:00", "zone": "CT", "opp": "Bartlett (Tennessee)", "site": "N", "type": "tournament", "event": "Memphis Hoopfest"},
  {"iso": "2027-01-08T18:00:00-08:00", "opp": "Archbishop Mitty", "site": "N", "type": "tournament", "event": "Mater Dei Showcase"},
  {"iso": "2027-01-09T17:30:00-08:00", "opp": "Francis Parker", "site": "N", "type": "tournament", "event": "Mater Dei Showcase"},
  {"iso": "2027-01-15T19:00:00-08:00", "opp": "Long Island Lutheran (New York)", "site": "N", "type": "tournament", "event": "Hoophall Classic", "tbd": true},
  {"iso": "2027-01-16T20:00:00-05:00", "zone": "ET", "opp": "Grace Christian (North Carolina)", "site": "N", "type": "tournament", "event": "Hoophall Classic"},
  {"iso": "2027-01-18T19:00:00-08:00", "opp": "Opponent to be announced", "site": "N", "type": "tournament", "event": "Apache Memorial Showcase", "tbd": true},
  {"iso": "2027-01-22T18:00:00-08:00", "opp": "Aquinas", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-01T19:30:00-08:00", "opp": "Fairmont Prep", "site": "H", "type": "regular"},
];

export const opponents = {};

export const scheduleNote = "The school calendar also holds February 13, 17, 20 and 27 for the CIF Southern Section playoffs. Dates and times can change.";

