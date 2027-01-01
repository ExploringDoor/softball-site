// THIS SEASON, 2026-27. Results and tip times: MaxPreps (updated December 31, 2026, read January 1, 2027). The school keeps its
// own schedule in a document that could not be read, so a time here is MaxPreps' time. Built by _work/make_data2.py.
//   iso     tip time with the offset of the place it is played: -08:00 in California and Las Vegas, -07:00 in Arizona
//   site    "H", "A" or "N". Left out on December 12 and January 8: both teams' schedules print "vs", so no source says where
//   result  { us: 61, them: 55 }, ot: 1 for overtime, 3 for triple overtime. Type it in here and the record, the coach's wins,
//           the next game and every "as of" date on the site move by themselves
// January 18 (Nike West vs East Coast Challenge) has no opponent yet, so it is in the note and not in the list.
export const games = [
  { iso: "2026-12-02T18:15:00-08:00", opp: "Canyon View", site: "N", place: "La Jolla", type: "tournament", event: "La Jolla Country Day Sweet 16 Invitational", result: { us: 74, them: 9 } },
  { iso: "2026-12-03T20:00:00-08:00", opp: "Victory Christian Academy", site: "N", place: "La Jolla", type: "tournament", event: "La Jolla Country Day Sweet 16 Invitational", result: { us: 78, them: 32 } },
  { iso: "2026-12-04T20:00:00-08:00", opp: "Mission Hills", site: "N", place: "La Jolla", type: "tournament", event: "La Jolla Country Day Sweet 16 Invitational", result: { us: 65, them: 22 } },
  { iso: "2026-12-05T17:30:00-08:00", opp: "La Jolla Country Day", site: "A", place: "La Jolla", type: "tournament", event: "La Jolla Country Day Sweet 16 Invitational, final", result: { us: 58, them: 26 } },
  { iso: "2026-12-12T17:15:00-08:00", opp: "Windward", type: "regular", result: { us: 59, them: 47 } },
  { iso: "2026-12-18T11:00:00-07:00", opp: "Cannon", site: "N", place: "Arizona Athletic Grounds, Mesa", type: "tournament", event: "Nike Tournament of Champions", result: { us: 75, them: 59 } },
  { iso: "2026-12-19T19:30:00-07:00", opp: "Mater Dei", site: "N", place: "Arizona Athletic Grounds, Mesa", type: "tournament", event: "Nike Tournament of Champions", result: { us: 54, them: 44 } },
  { iso: "2026-12-21T19:00:00-07:00", opp: "Bishop McNamara", site: "N", place: "Arizona Athletic Grounds, Mesa", type: "tournament", event: "Nike Tournament of Champions, semifinal", result: { us: 62, them: 67, ot: 3 } },
  { iso: "2026-12-22T17:30:00-07:00", opp: "Etiwanda", site: "N", place: "Arizona Athletic Grounds, Mesa", type: "tournament", event: "Nike Tournament of Champions, third place game", result: { us: 63, them: 51 } },
  { iso: "2027-01-05T18:30:00-08:00", opp: "Oakland Tech", site: "H", type: "regular" },
  { iso: "2027-01-08T18:00:00-08:00", opp: "Ontario Christian", type: "tournament" },
  { iso: "2027-01-09T11:30:00-08:00", opp: "Centennial (Corona)", site: "A", type: "regular" },
  { iso: "2027-01-12T18:30:00-08:00", opp: "Saint Francis", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-15T18:30:00-08:00", opp: "St. Ignatius", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-16T17:30:00-08:00", opp: "Bishop Gorman", site: "A", type: "regular" },
  { iso: "2027-01-19T18:00:00-08:00", opp: "Archbishop Riordan", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-22T15:00:00-08:00", opp: "Sacred Heart Cathedral", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-26T18:00:00-08:00", opp: "Valley Christian", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-02T18:30:00-08:00", opp: "Saint Francis", site: "A", conf: true, type: "regular" },
  { iso: "2027-02-05T18:30:00-08:00", opp: "St. Ignatius", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-09T18:00:00-08:00", opp: "Archbishop Riordan", site: "A", conf: true, type: "regular" },
  { iso: "2027-02-12T18:30:00-08:00", opp: "Sacred Heart Cathedral", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-16T18:00:00-08:00", opp: "Valley Christian", site: "A", conf: true, type: "regular" },
];

// Opponent logos. None: a clean monogram shows.
export const opponents = {};

export const scheduleNote = "Dates and times as MaxPreps listed them on December 31, 2026. It also lists a January 18 game at the Nike West vs East Coast Challenge, opponent to be announced. Tip times can change, so check with the school before you travel.";
