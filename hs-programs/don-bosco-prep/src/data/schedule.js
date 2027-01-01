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
//   place   gym name or town for away and neutral games, only when a source gives it (optional).
//           The calendar file carries a place only then: it never says "Away"
//   conf    true for a league or division game
//   type    "regular", "tournament", "playoff" or "scrimmage" (scrimmages never count)
//   event   name of the tournament or playoff round (optional)
//   tbd     true when the time is not set (shown as "Time TBA", left out of the countdown)
//   off     "Postponed" or "Canceled": shown in place of the time, never the next game
//   result  once it is final:
//             { us: 61, them: 55 }          add ot: 1 for overtime, ot: 2 for double overtime
//             { won: true } or { won: false }   when a source says who won but not the score
//           An equal score is a tie and counts as one. A past game with no result
//           says "Result not posted" two hours after its tip time and stays out of the record,
//           and the next game line moves on to the game after it.
// Built from research/data.json by _work/convert.py. Every game is in the Eastern time zone, the South Carolina trip included.

export const games = [
  { iso: "2026-12-11T17:00:00-05:00", opp: "Hillsborough", site: "N", place: "Montgomery High School, Skillman", type: "regular", event: "NJBCA Tip-Off Classic", result: { us: 39, them: 45 } },
  { iso: "2026-12-12T20:00:00-05:00", opp: "Our Lady of Lourdes (N.Y.)", site: "H", type: "regular", result: { us: 70, them: 44 } },
  { iso: "2026-12-15T19:00:00-05:00", opp: "Newark Tech", site: "A", place: "Newark", type: "regular", result: { us: 71, them: 45 } },
  { iso: "2026-12-17T19:00:00-05:00", opp: "Kennedy (Paterson)", site: "A", place: "John F. Kennedy Educational Complex, Paterson", type: "regular", result: { us: 90, them: 99 } },
  { iso: "2026-12-21T19:00:00-05:00", opp: "Gill St. Bernard's", site: "H", type: "regular", result: { us: 75, them: 43 } },
  { iso: "2026-12-22T19:30:00-05:00", opp: "Passaic", site: "H", type: "regular", result: { us: 60, them: 25 } },
  { iso: "2026-12-27T18:50:00-05:00", opp: "Goose Creek (S.C.)", site: "A", type: "regular", result: { us: 75, them: 40 } },
  { iso: "2026-12-29T12:10:00-05:00", opp: "Portsmouth Christian (Va.)", type: "regular", result: { us: 74, them: 41 } },
  { iso: "2026-12-30T14:50:00-05:00", opp: "Providence Day (N.C.)", site: "N", place: "North Charleston Athletic Center, S.C.", type: "regular", result: { us: 70, them: 69 } },
  { iso: "2027-01-03T13:00:00-05:00", opp: "Rutgers Prep", site: "A", place: "Somerset", type: "regular" },
  { iso: "2027-01-05T19:00:00-05:00", opp: "Paramus Catholic", site: "A", place: "Paramus", conf: true, type: "regular" },
  { iso: "2027-01-07T19:00:00-05:00", opp: "St. Joseph Regional", site: "A", place: "Montvale", conf: true, type: "regular" },
  { iso: "2027-01-12T19:00:00-05:00", opp: "Bergen Catholic", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-14T19:00:00-05:00", opp: "DePaul Catholic", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-16T11:30:00-05:00", opp: "Hackensack", site: "H", type: "regular" },
  { iso: "2027-01-16T13:00:00-05:00", opp: "St. Peter's Prep", site: "A", place: "Jersey City", type: "regular" },
  { iso: "2027-01-21T19:00:00-05:00", opp: "Ramapo", site: "H", type: "regular" },
  { iso: "2027-01-26T19:00:00-05:00", opp: "Tenafly", site: "A", place: "Tenafly", type: "regular" },
  { iso: "2027-01-28T19:00:00-05:00", opp: "St. Rose", site: "H", type: "regular" },
  { iso: "2027-02-02T19:00:00-05:00", opp: "Paramus Catholic", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-04T19:00:00-05:00", opp: "St. Joseph Regional", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-09T19:00:00-05:00", opp: "Bergen Catholic", site: "A", place: "Oradell", conf: true, type: "regular" },
  { iso: "2027-02-11T19:00:00-05:00", opp: "DePaul Catholic", site: "A", place: "Wayne", conf: true, type: "regular" },
  { iso: "2027-02-18T19:00:00-05:00", opp: "Passaic County Tech", site: "H", type: "regular" },
];

// No opponent logo files: a monogram shows.
export const opponents = {};

// One line under the schedule.
export const scheduleNote = "Dates, times and scores as the MaxPreps schedule lists them, read January 1, 2027. The December 22 score against Passaic is 60-25 per the MaxPreps schedule and SI.com; a MaxPreps recap prints 63-25. MaxPreps lists two games on January 16, ninety minutes apart: the coach confirms which one stands. County and state tournament games are added when the brackets are set.";
