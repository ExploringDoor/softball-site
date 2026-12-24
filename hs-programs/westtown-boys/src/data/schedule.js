// 2026-27 SCHEDULE AND RESULTS, from the school's team page as opened on
// Dec. 24, 2026 (westtown.edu/athletic-schedule/basketball-boys-varsity).
// Scores are the school's. Showcase games the school labels "Away" are marked
// neutral with the gym named. The league playoff and PAISAA rows at the end are
// the dates the school lists; who plays in them depends on results.
// One event name on the school page carries a name this site does not print;
// it is listed as "Play by Play showcase" (lead's ruling).

export const games = [
  {"iso": "2026-11-07T16:00:00-05:00", "opp": "Phelps School", "site": "H", "type": "regular", "result": {"us": 69, "them": 61}},
  {"iso": "2026-11-08T16:00:00-05:00", "opp": "Life Male STEM Academy", "site": "H", "type": "regular", "result": {"us": 84, "them": 58}},
  {"iso": "2026-11-12T18:00:00-05:00", "opp": "Garden State Academy", "site": "H", "type": "tournament", "event": "Westtown Invitational", "result": {"us": 56, "them": 49}},
  {"iso": "2026-11-13T20:00:00-05:00", "opp": "Rocktop Academy", "site": "H", "type": "tournament", "event": "Westtown Invitational", "result": {"us": 97, "them": 70}},
  {"iso": "2026-11-14T18:00:00-05:00", "opp": "Phelps Prep", "site": "H", "type": "tournament", "event": "Westtown Invitational", "result": {"us": 75, "them": 54}},
  {"iso": "2026-12-02T17:30:00-05:00", "opp": "West Nottingham Academy", "site": "H", "type": "regular", "result": {"us": 81, "them": 73}},
  {"iso": "2026-12-05T16:00:00-05:00", "opp": "Penn Charter", "site": "H", "type": "regular", "result": {"us": 94, "them": 62}},
  {"iso": "2026-12-08T17:30:00-05:00", "opp": "Saint Edmunds (Australia)", "site": "H", "type": "regular", "result": {"us": 113, "them": 35}},
  {"iso": "2026-12-12T17:45:00-05:00", "opp": "St. Frances Academy", "site": "N", "place": "Salesianum School, Wilmington, Del.", "type": "tournament", "event": "D1 Showcase", "result": {"us": 53, "them": 43}},
  {"iso": "2026-12-13T16:00:00-05:00", "opp": "Life Center Academy", "site": "N", "place": "St. Joseph's Prep", "type": "tournament", "event": "Play by Play showcase", "result": {"us": 58, "them": 60}},
  {"iso": "2026-12-16T16:00:00-05:00", "opp": "Hill School", "site": "H", "type": "regular", "result": {"us": 75, "them": 50}},
  {"iso": "2026-12-17T17:45:00-05:00", "opp": "Rocktop Academy", "site": "H", "type": "regular", "result": {"us": 105, "them": 77}},
  {"iso": "2026-12-29T15:15:00-05:00", "opp": "Mt. Zion", "site": "N", "place": "Wicomico Civic Center, Maryland", "type": "tournament", "event": "Governor's Challenge"},
  {"iso": "2026-12-30T18:45:00-05:00", "opp": "CIA Bella Vista", "site": "N", "place": "Wicomico Civic Center, Maryland", "type": "tournament", "event": "Governor's Challenge"},
  {"iso": "2027-01-05T17:30:00-05:00", "opp": "Abington Friends", "site": "A", "place": "Abington Friends School", "conf": true, "type": "regular"},
  {"iso": "2027-01-08T19:00:00-05:00", "opp": "George School", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-09T16:00:00-05:00", "opp": "Blair Academy", "site": "N", "place": "Franklin High School", "type": "tournament", "event": "Cre8tors Cup"},
  {"iso": "2027-01-15T19:00:00-05:00", "opp": "Friends' Central", "site": "H", "conf": true, "type": "regular"},
  {"iso": "2027-01-16T16:00:00-05:00", "opp": "Springdale Prep", "site": "N", "place": "York, Pa.", "type": "tournament", "event": "Hoops for Harmony Showcase"},
  {"iso": "2027-01-17T16:00:00-05:00", "opp": "To be announced", "site": "N", "place": "York, Pa.", "type": "tournament", "event": "Hoops for Harmony Showcase"},
  {"iso": "2027-01-20T17:45:00-05:00", "opp": "Academy of the New Church", "site": "A", "place": "Academy of the New Church School", "conf": true, "type": "regular"},
  {"iso": "2027-01-22T19:00:00-05:00", "opp": "Friends Select", "site": "A", "place": "Friends Select School", "conf": true, "type": "regular"},
  {"iso": "2027-01-24T14:30:00-05:00", "opp": "Cats Academy (MA)", "site": "N", "place": "John Carroll School, Maryland", "type": "tournament", "event": "Immanuel Quickley Invitational"},
  {"iso": "2027-01-26T16:00:00-05:00", "opp": "Shipley", "site": "A", "place": "Shipley School", "conf": true, "type": "regular"},
  {"iso": "2027-01-28T17:45:00-05:00", "opp": "Hun School", "site": "H", "type": "regular"},
  {"iso": "2027-01-29T19:00:00-05:00", "opp": "Perkiomen School", "site": "H", "type": "regular"},
  {"iso": "2027-02-02T17:30:00-05:00", "opp": "Germantown Friends", "site": "A", "place": "Germantown Friends School", "conf": true, "type": "regular"},
  {"iso": "2027-02-05T16:00:00-05:00", "opp": "Covenant College Prep", "site": "H", "type": "regular"},
  {"iso": "2027-02-09T19:00:00-05:00", "opp": "To be announced", "site": "H", "type": "playoff", "event": "Friends Schools League semifinals", "tbd": true},
  {"iso": "2027-02-12T20:00:00-05:00", "opp": "To be announced", "site": "H", "type": "playoff", "event": "Friends Schools League championship"},
  {"iso": "2027-02-16T19:00:00-05:00", "opp": "To be announced", "site": "H", "type": "playoff", "event": "PAISAA state tournament", "tbd": true},
  {"iso": "2027-02-19T19:00:00-05:00", "opp": "To be announced", "site": "H", "type": "playoff", "event": "PAISAA state tournament", "tbd": true},
  {"iso": "2027-02-23T19:00:00-05:00", "opp": "To be announced", "site": "H", "type": "playoff", "event": "PAISAA state tournament", "tbd": true},
  {"iso": "2027-02-26T20:00:00-05:00", "opp": "To be announced", "site": "N", "place": "Hagan Arena, Saint Joseph's University", "type": "playoff", "event": "PAISAA state championship"},
];

export const opponents = {};

export const scheduleNote = "Dates, times and scores are from the school's own schedule page, checked Dec. 24, 2026. The league playoff and PAISAA dates are the ones the school lists and depend on results. Home games are on Coach Downey Court.";
