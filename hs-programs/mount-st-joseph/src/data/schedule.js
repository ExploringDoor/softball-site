// THIS SEASON'S SCHEDULE AND RESULTS
// One entry per varsity game, in date order.
//   iso     tip time with the UTC offset of the home gym: "2026-12-29T19:00:00-05:00"
//           (the countdown, the calendar file and "next game" all read this)
//           Eastern -05:00, Central -06:00, Mountain -07:00, Pacific -08:00. The clocks change on
//           March 14, 2027: from that day on one hour less, Eastern -04:00 and so on
//           Time not set: write T19:00:00 and tbd: true
//   opp     opponent, spelled the same way everywhere
//   site    "H" home, "A" away, "N" neutral. Leave it out when no source says: the game
//           counts in the record, but home and away records then stay off the pages
//   place   gym name for away and neutral games (optional)
//   conf    true for a league or division game
//   type    "regular", "tournament", "playoff" or "scrimmage" (scrimmages never count)
//   event   name of the tournament or playoff round (optional)
//   tbd     true when the time is not set (shown as "Time TBA", left out of the countdown)
//   off     "Postponed" or "Canceled": shown in place of the time, never the next game
//   result  once it is final:
//             { us: 61, them: 55 }          add ot: 1 for overtime, ot: 2 for double overtime
//             { won: true } or { won: false }   when a source says who won but not the score
//           An equal score is a tie and counts as one. A past game with no result
//           says "Result not posted" and stays out of the record.
// Results through December 29, 2026. Sources: the school's team page (read January 1, 2027) for the first 15 results and
// every date, time and gym; WCYB and MaxPreps for the two Arby's Classic games of December 27 and 28; CoachT (Alcoa's
// schedule) for December 29. Where the league and the school print different tip times the school's is used.

export const games = [
  { iso: "2026-11-18T18:00:00-05:00", opp: "Indian Creek", site: "A", place: "Indian Creek School", type: "regular", result: { us: 81, them: 33 } },
  { iso: "2026-11-20T19:00:00-05:00", opp: "Archbishop Curley", site: "A", place: "Archbishop Curley", type: "regular", result: { us: 73, them: 47 } },
  { iso: "2026-11-23T18:00:00-05:00", opp: "Friends", site: "H", type: "regular", result: { us: 66, them: 40 } },
  { iso: "2026-11-25T17:15:00-05:00", opp: "Concordia Prep", site: "H", type: "regular", result: { us: 82, them: 46 } },
  { iso: "2026-11-28T19:45:00-05:00", opp: "Bishop Ireton", site: "N", place: "St. Frances Academy", type: "tournament", event: "Mayhem in B'More", result: { us: 66, them: 49 } },
  { iso: "2026-11-30T17:30:00-05:00", opp: "Severn", site: "A", place: "Severn School", type: "regular", result: { us: 71, them: 34 } },
  { iso: "2026-12-01T18:00:00-05:00", opp: "Annapolis Area Christian", site: "H", type: "regular", result: { us: 84, them: 49 } },
  { iso: "2026-12-04T18:00:00-05:00", opp: "John Carroll", site: "A", place: "John Carroll", conf: true, type: "regular", result: { us: 61, them: 44 } },
  { iso: "2026-12-07T18:00:00-05:00", opp: "The Seed School", site: "H", type: "regular", result: { us: 84, them: 34 } },
  { iso: "2026-12-09T18:00:00-05:00", opp: "Glenelg Country", site: "H", type: "regular", result: { us: 58, them: 57 } },
  { iso: "2026-12-11T19:00:00-05:00", opp: "Loyola", site: "H", conf: true, type: "regular", result: { us: 73, them: 40 } },
  { iso: "2026-12-18T17:00:00-05:00", opp: "St. Paul's", site: "H", type: "regular", result: { us: 69, them: 49 } },
  { iso: "2026-12-19T12:00:00-05:00", opp: "Father Ryan", site: "H", type: "regular", result: { us: 57, them: 39 } },
  { iso: "2026-12-21T18:00:00-05:00", opp: "St. John's Catholic Prep", site: "H", type: "regular", result: { us: 76, them: 41 } },
  { iso: "2026-12-23T18:00:00-05:00", opp: "Mount Carmel", site: "H", conf: true, type: "regular", result: { us: 48, them: 47, ot: 1 } },
  { iso: "2026-12-27T20:30:00-05:00", opp: "Pickett County", site: "N", place: "Virginia High School, Bristol, Virginia", type: "tournament", event: "Arby's Classic", result: { us: 71, them: 68 } },
  { iso: "2026-12-28T19:00:00-05:00", opp: "Mentor", site: "N", place: "Virginia High School, Bristol, Virginia", type: "tournament", event: "Arby's Classic", result: { us: 82, them: 90 } },
  { iso: "2026-12-29T16:00:00-05:00", opp: "Alcoa", site: "N", place: "Virginia High School, Bristol, Virginia", type: "tournament", event: "Arby's Classic", result: { us: 48, them: 45 } },
  { iso: "2027-01-02T16:00:00-05:00", opp: "Benedictine", site: "N", place: "Oakland Mills High School, Columbia", type: "tournament", event: "Columbia Classic" },
  { iso: "2027-01-04T19:00:00-05:00", opp: "Gilman", site: "H", type: "regular" },
  { iso: "2027-01-06T17:30:00-05:00", opp: "St. Mary's", site: "A", place: "St. Mary's High School", conf: true, type: "regular" },
  { iso: "2027-01-08T18:00:00-05:00", opp: "McDonogh", site: "H", type: "regular" },
  { iso: "2027-01-09T19:00:00-05:00", opp: "CATS Academy", site: "N", place: "Columbia, gym to be announced", type: "tournament", event: "Clash of the Titans", tbd: true },
  { iso: "2027-01-11T18:00:00-05:00", opp: "John Carroll", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-13T19:00:00-05:00", opp: "Archbishop Spalding", site: "A", place: "Archbishop Spalding", conf: true, type: "regular" },
  { iso: "2027-01-15T19:00:00-05:00", opp: "Calvert Hall", site: "A", place: "Calvert Hall", conf: true, type: "regular" },
  { iso: "2027-01-16T14:00:00-05:00", opp: "Boys' Latin", site: "A", place: "Boys' Latin", type: "regular" },
  { iso: "2027-01-20T19:00:00-05:00", opp: "St. Frances", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-23T14:00:00-05:00", opp: "St. Vincent Pallotti", site: "A", place: "St. Vincent Pallotti", type: "regular" },
  { iso: "2027-01-27T19:00:00-05:00", opp: "St. Vincent Pallotti", site: "H", type: "regular" },
  { iso: "2027-01-29T18:30:00-05:00", opp: "Mount Carmel", site: "A", place: "Our Lady of Mount Carmel", conf: true, type: "regular" },
  { iso: "2027-02-01T19:00:00-05:00", opp: "St. Frances", site: "A", place: "St. Frances Academy", conf: true, type: "regular" },
  { iso: "2027-02-03T19:00:00-05:00", opp: "Calvert Hall", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-05T18:00:00-05:00", opp: "Glenelg Country", site: "A", place: "Glenelg Country School", type: "regular" },
  { iso: "2027-02-06T19:00:00-05:00", opp: "Bishop McNamara", site: "N", place: "Coppin State University", type: "tournament", event: "Stay Melo Invitational", tbd: true },
  { iso: "2027-02-08T19:00:00-05:00", opp: "Archbishop Spalding", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-10T19:00:00-05:00", opp: "Loyola", site: "A", place: "Loyola Blakefield", conf: true, type: "regular" },
  { iso: "2027-02-12T18:00:00-05:00", opp: "St. Mary's", site: "H", conf: true, type: "regular" },
];

// No opponent logo files are used: every team shows its initials.
export const opponents = {};

export const scheduleNote = "Dates, times and gyms as the school lists them on January 1, 2027. The school's calendar has the MIAA A Conference quarterfinals on February 16 and the Baltimore Catholic League Tournament quarterfinals on February 24. Home games are streamed on MSJ TV.";
