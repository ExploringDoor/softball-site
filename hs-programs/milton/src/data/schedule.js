// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27. Written by _work/build_data.py from research/data.json.
// Source: the MaxPreps schedule, updated Dec. 30, 2026 and read Jan. 1, 2027.
//   iso     tip time with the UTC offset of the gym. Eastern -05:00, Central -06:00 (Springfield, Missouri)
//   site    "H" home, "A" away, "N" neutral. Left out where MaxPreps says only "vs" (McEachern, Kell)
//   tbd     true when no time is posted, and for the four games in Honolulu: MaxPreps prints a
//           clock time for them without its zone, so only the date it lists is shown
//   result  { us, them } once it is final
// St. Paul VI: MaxPreps prints Dec. 20 at 1:00 a.m. That is Eastern time, 8:00 p.m. on Dec. 19 in Honolulu
// (Paul VI's own list prints all its games there the same way), so the game is shown on Dec. 19.
// The Dec. 17 score is 56-49 on MaxPreps (used here, with its points totals) and 56-47 on SBLive.
export const games = [
  {"iso": "2026-11-21T12:00:00-05:00", "opp": "Mount Vernon", "site": "N", "type": "regular", "result": {"us": 64, "them": 72}},
  {"iso": "2026-11-24T20:30:00-05:00", "opp": "Dacula", "site": "N", "type": "regular", "result": {"us": 65, "them": 75}},
  {"iso": "2026-12-04T19:30:00-05:00", "opp": "Riverwood", "site": "A", "conf": true, "type": "regular", "result": {"us": 66, "them": 49}},
  {"iso": "2026-12-08T19:20:00-05:00", "opp": "Johns Creek", "site": "H", "conf": true, "type": "regular", "result": {"us": 67, "them": 53}},
  {"iso": "2026-12-12T17:00:00-05:00", "opp": "Alexander", "site": "N", "type": "regular", "result": {"us": 64, "them": 58}},
  {"iso": "2026-12-17T20:00:00-05:00", "opp": "University Laboratory School (HI)", "site": "N", "place": "Honolulu, Hawaii", "type": "tournament", "tbd": true, "result": {"us": 56, "them": 49}},
  {"iso": "2026-12-19T19:00:00-05:00", "opp": "St. Paul VI (VA)", "site": "N", "place": "Honolulu, Hawaii", "type": "tournament", "tbd": true, "result": {"us": 46, "them": 74}},
  {"iso": "2026-12-21T15:30:00-05:00", "opp": "'Iolani (HI)", "site": "A", "place": "'Iolani School, Honolulu", "type": "tournament", "tbd": true, "result": {"us": 45, "them": 50}},
  {"iso": "2026-12-22T20:30:00-05:00", "opp": "Whitney Young (IL)", "site": "N", "place": "Honolulu, Hawaii", "type": "tournament", "tbd": true, "result": {"us": 64, "them": 65}},
  {"iso": "2027-01-02T16:30:00-05:00", "opp": "North Cobb", "site": "N", "type": "regular"},
  {"iso": "2027-01-05T19:20:00-05:00", "opp": "Alpharetta", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-08T19:00:00-05:00", "opp": "Lanier", "site": "A", "conf": true, "type": "regular", "tbd": true},
  {"iso": "2027-01-11T19:30:00-05:00", "opp": "Roswell", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-14T19:00:00-06:00", "opp": "TBA", "site": "N", "place": "Springfield, Missouri", "event": "Bass Pro Tournament of Champions", "type": "tournament", "tbd": true},
  {"iso": "2027-01-15T19:00:00-06:00", "opp": "TBA", "site": "N", "place": "Springfield, Missouri", "event": "Bass Pro Tournament of Champions", "type": "tournament", "tbd": true},
  {"iso": "2027-01-16T19:00:00-06:00", "opp": "TBA", "site": "N", "place": "Springfield, Missouri", "event": "Bass Pro Tournament of Champions", "type": "tournament", "tbd": true},
  {"iso": "2027-01-19T19:30:00-05:00", "opp": "Johns Creek", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-01-22T19:30:00-05:00", "opp": "Gainesville", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-23T19:30:00-05:00", "opp": "McEachern", "type": "regular"},
  {"iso": "2027-01-29T19:00:00-05:00", "opp": "Lanier", "site": "H", "conf": true, "type": "regular", "tbd": true},
  {"iso": "2027-01-30T18:30:00-05:00", "opp": "Kell", "type": "regular"},
  {"iso": "2027-02-02T19:30:00-05:00", "opp": "Alpharetta", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-02-05T19:30:00-05:00", "opp": "Riverwood", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-02-09T19:30:00-05:00", "opp": "Roswell", "site": "A", "conf": true, "type": "regular"},
  {"iso": "2027-02-12T19:30:00-05:00", "opp": "Gainesville", "site": "A", "conf": true, "type": "regular"},
];

// Optional logo files for opponents, in public/logos. Without one a clean monogram shows.
export const opponents = {};

// One line under the schedule. "" to drop it.
export const scheduleNote = "Dates and times are from the MaxPreps schedule as read on January 1, 2027, and can change. Opponents for the Bass Pro Tournament of Champions (January 14 to 16, Springfield, Missouri) have not been posted. MaxPreps lists the St. Paul VI game under December 20 because it prints Eastern time: in Honolulu it was the evening of December 19.";
