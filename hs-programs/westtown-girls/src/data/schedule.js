// THE 2026-27 SCHEDULE AND RESULTS, from the school's team page and the team's
// own schedule graphic, both read Dec. 24, 2026. Scores are Westtown first.
// Three things the school had not posted that day are left as they were found:
//   Dec. 18 vs Notre Dame (SK): no result posted
//   Dec. 20: a Tournament of Champions date with no opponent or result (left out)
//   Dec. 21 vs Example Academy National: a score of 59-43 with no win or loss
//            marked, so no result is entered here
// Phoenix tip times are entered in Mountain time (-07:00).

export const games = [
  { iso: "2026-11-20T16:00:00-05:00", opp: "Hoosac", site: "H", type: "regular", result: { us: 55, them: 44 } },
  { iso: "2026-12-05T15:40:00-05:00", opp: "Bishop McNamara", site: "N", place: "St. Paul VI Catholic High School, Virginia", type: "regular", result: { us: 58, them: 61 } },
  { iso: "2026-12-06T12:40:00-05:00", opp: "Bishop Ireton", site: "N", place: "St. Paul VI Catholic High School, Virginia", type: "regular", result: { us: 55, them: 63 } },
  { iso: "2026-12-09T17:30:00-05:00", opp: "Archbishop Carroll", site: "H", type: "regular", result: { us: 71, them: 61 } },
  { iso: "2026-12-11T19:30:00-05:00", opp: "St. James Performance Academy", site: "N", place: "Alan Horwitz Sixth Man Center, Philadelphia", type: "tournament", event: "Nike The Chosen One", result: { us: 36, them: 44 } },
  { iso: "2026-12-18T12:30:00-07:00", opp: "Notre Dame (Saskatchewan)", site: "N", place: "Arizona Athletic Grounds", type: "tournament", event: "Tournament of Champions" },
  { iso: "2026-12-19T19:30:00-07:00", opp: "All Aussie Academy White", site: "N", place: "Arizona Athletic Grounds", type: "tournament", event: "Tournament of Champions", result: { us: 76, them: 64 } },
  { iso: "2026-12-21T16:30:00-07:00", opp: "Example Academy National", site: "N", place: "Arizona Athletic Grounds", type: "tournament", event: "Tournament of Champions" },
  { iso: "2026-12-22T12:00:00-07:00", opp: "Crestwood Prep", site: "N", place: "Phoenix, Arizona", type: "tournament", event: "Tournament of Champions", tbd: true, result: { us: 44, them: 69 } },
  { iso: "2027-01-03T10:35:00-05:00", opp: "Catholic (Virginia)", site: "N", place: "Jefferson University", type: "tournament", event: "Blue Star Invitational" },
  { iso: "2027-01-05T17:30:00-05:00", opp: "Abington Friends", site: "A", place: "Abington Friends School", conf: true, type: "regular" },
  { iso: "2027-01-08T17:30:00-05:00", opp: "George School", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-09T13:00:00-05:00", opp: "Western Reserve Academy", site: "H", type: "regular" },
  { iso: "2027-01-13T17:30:00-05:00", opp: "Friends' Central", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-16T18:00:00-05:00", opp: "DME Academy", site: "N", place: "Basketball Hall of Fame, Springfield, Massachusetts", type: "tournament", event: "Hall of Fame Game" },
  { iso: "2027-01-22T17:30:00-05:00", opp: "Friends Select", site: "A", place: "Friends Select School", conf: true, type: "regular" },
  { iso: "2027-01-23T12:00:00-05:00", opp: "Bullis", site: "N", place: "The Bronx, New York", type: "tournament", event: "Mecca NYC", tbd: true },
  { iso: "2027-01-26T17:30:00-05:00", opp: "Shipley", site: "A", place: "Shipley School", conf: true, type: "regular" },
  { iso: "2027-01-29T17:30:00-05:00", opp: "Perkiomen School", site: "H", type: "regular" },
  { iso: "2027-01-31T12:00:00-05:00", opp: "Opponent to be announced", site: "N", place: "Jefferson University", type: "tournament", event: "Scholastic Play by Play", tbd: true },
  { iso: "2027-02-02T17:30:00-05:00", opp: "Germantown Friends", site: "H", conf: true, type: "regular" },
];

// No opponent logos were gathered: every opponent shows its initials.
export const opponents = {};

export const scheduleNote = "From the school's team page and the team's schedule graphic, read Dec. 24, 2026. The school also lists a Tournament of Champions game on Dec. 20 with no opponent or result, shows a 59-43 score on Dec. 21 without marking the winner, and holds Feb. 26 at Hagan Arena with no opponent named. Phoenix tip times are shown in Eastern time. Home games stream on the school's Hudl page.";
