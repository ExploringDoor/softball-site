// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27.
// Read from the MaxPreps schedule page on January 1, 2027 (its own stamp: "last updated Jan 1, 2027").
// Record there: 3-3 overall, 2-1 in Division I. Shapes are explained in TEMPLATE.md.
//   Dec. 28 to 30 were three morning games at one holiday tournament. MaxPreps calls Dec. 28 a home
//   game and Dec. 29 neutral, but Calhoun City's own MaxPreps schedule (read Jan. 1, 2027) shows it
//   playing tournament games against Gainesville (VA) and Regent Prep on the next two mornings, so it
//   was not in Warwick. Dec. 28 and 29 are marked neutral, Dec. 30 away at Cane Bay. None is a home
//   game, and home plus away and neutral add up to the record. The tournament's name was not found.
export const games = [
  { iso: "2026-12-15T19:00:00-05:00", opp: "Classical", site: "A", conf: true, type: "regular", result: { us: 49, them: 50 }, note: "Led by 14 after three quarters" },
  { iso: "2026-12-17T19:00:00-05:00", opp: "Barrington", site: "A", conf: true, type: "regular", result: { us: 52, them: 38 }, note: "Opened the game 17-0" },
  { iso: "2026-12-21T18:30:00-05:00", opp: "South Kingstown", site: "A", conf: true, type: "regular", result: { us: 83, them: 38 }, note: "Michael D'Ambra passed 1,000 career points" },
  { iso: "2026-12-28T10:30:00-05:00", opp: "Calhoun City (MS)", site: "N", type: "tournament", result: { us: 71, them: 45 } },
  { iso: "2026-12-29T11:00:00-05:00", opp: "Boyd Anderson (FL)", site: "N", type: "tournament", result: { us: 51, them: 52 } },
  { iso: "2026-12-30T09:15:00-05:00", opp: "Cane Bay (SC)", site: "A", place: "Summerville, S.C.", type: "tournament", result: { us: 62, them: 73 } },
  { iso: "2027-01-06T18:30:00-05:00", opp: "Central", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-08T18:30:00-05:00", opp: "Cranston East", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-09T13:30:00-05:00", opp: "Bridgewater-Raynham (MA)", site: "A", type: "regular" },
  { iso: "2027-01-12T18:30:00-05:00", opp: "Cumberland", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-17T15:00:00-05:00", opp: "Wareham (MA)", site: "H", type: "regular" },
  { iso: "2027-01-22T18:30:00-05:00", opp: "East Providence", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-23T17:00:00-05:00", opp: "East Catholic (CT)", site: "A", type: "regular" },
  { iso: "2027-01-28T18:30:00-05:00", opp: "Mount Pleasant", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-01T18:30:00-05:00", opp: "Classical", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-03T19:00:00-05:00", opp: "Lincoln", site: "A", conf: true, type: "regular" },
  { iso: "2027-02-05T18:30:00-05:00", opp: "Tolman", site: "H", type: "regular" },
  { iso: "2027-02-08T19:00:00-05:00", opp: "Cranston West", site: "A", conf: true, type: "regular" },
];

// No opponent logo files: every team shows a clean monogram.
export const opponents = {};

export const scheduleNote = "Schedule and scores as MaxPreps listed them on January 1, 2027. Three early December dates against Massachusetts teams (Seekonk, Catholic Memorial and Lexington) have no counted result there and are left off. The games of Dec. 28 to 30 were three mornings at one holiday tournament: MaxPreps lists the first as a home game, but that opponent played tournament games on the next two mornings, so none of the three is counted as a home game here. Dates and times can change, so check before you travel.";
// When the schedule above was last read against its source.
export const scheduleAsOf = "2027-01-01";
