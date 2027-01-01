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
// PLACEHOLDER games for a made up program. Replace all of them.

export const games = [
  { iso: "2026-12-04T19:00:00-05:00", opp: "Example Central", site: "H", type: "regular", result: { us: 68, them: 52 } },
  { iso: "2026-12-08T19:30:00-05:00", opp: "Sample Valley", site: "A", conf: true, type: "regular", result: { us: 61, them: 55 } },
  { iso: "2026-12-11T19:00:00-05:00", opp: "Placeholder Prep", site: "H", type: "regular", result: { us: 57, them: 60 } },
  { iso: "2026-12-15T19:00:00-05:00", opp: "Demo Academy", site: "A", conf: true, type: "regular", result: { us: 72, them: 49 } },
  { iso: "2026-12-18T19:00:00-05:00", opp: "Lorem Ridge", site: "H", conf: true, type: "regular", result: { us: 66, them: 58 } },
  { iso: "2026-12-22T18:00:00-05:00", opp: "Ipsum Catholic", site: "A", type: "regular", result: { us: 59, them: 51, ot: 1 } },
  { iso: "2026-12-29T18:00:00-05:00", opp: "Mock Heights", site: "N", place: "Sample Arena", type: "tournament", event: "Holiday Classic", result: { us: 64, them: 58 } },
  { iso: "2026-12-30T19:30:00-05:00", opp: "Specimen East", site: "N", place: "Sample Arena", type: "tournament", event: "Holiday Classic", result: { us: 55, them: 61 } },
  { iso: "2027-01-05T19:00:00-05:00", opp: "Test Valley", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-08T19:00:00-05:00", opp: "Filler Tech", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-12T19:00:00-05:00", opp: "Standin North", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-15T19:30:00-05:00", opp: "Sample Valley", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-19T19:00:00-05:00", opp: "Proxy Park", site: "A", type: "regular" },
  { iso: "2027-01-22T19:00:00-05:00", opp: "Demo Academy", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-26T19:00:00-05:00", opp: "Lorem Ridge", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-29T19:00:00-05:00", opp: "Test Valley", site: "A", conf: true, type: "regular" },
  { iso: "2027-02-02T19:00:00-05:00", opp: "Filler Tech", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-05T19:00:00-05:00", opp: "Standin North", site: "A", conf: true, type: "regular" },
  { iso: "2027-02-09T19:00:00-05:00", opp: "Example Central", site: "A", type: "regular" },
  { iso: "2027-02-12T19:00:00-05:00", opp: "Placeholder Prep", site: "A", type: "regular", tbd: true },
];

// Optional logo files for opponents, in public/logos. A team with no logo gets a
// monogram of its initials, which is fine.
//   "Opponent Name": { logo: "/logos/opponent-name.png" }
export const opponents = {};

// One line under the schedule (ticket price, streaming, where to park). "" to drop it.
export const scheduleNote = "Dates and times can change. Check back before you travel.";
