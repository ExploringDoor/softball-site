// THIS SEASON'S SCHEDULE AND RESULTS, 2026-27. Read again on January 1, 2027.
// Results: MaxPreps and The Dialog's game stories. Salesianum's score first.
//   iso     tip time with the UTC offset of the home gym (Eastern, -05:00)
//   site    "H" home, "A" away, "N" neutral. Left out when no source says
//   tbd     true when the time is not settled
//   result  { us, them, ot } or { won: false } when the score was not posted
// December 28: The Dialog listed the Central Dauphin game and printed the Sals at 4-4 two days
// later, so the game was played and lost. Neither school's schedule page shows a score, so none
// is printed. December 11: 88-45 per The Dialog (MaxPreps lists 88-46).
// January 9: the Caravel game is at Drexel at 2 PM (The Dialog, December 31). January 17: both
// schools list Phelps at 1:00 and at 5:30, so the time stays open.

export const games = [
  { iso: "2026-12-01T19:30:00-05:00", opp: "Germantown Academy (PA)", site: "H", type: "regular", result: { us: 76, them: 65 } },
  { iso: "2026-12-09T18:00:00-05:00", opp: "Tatnall", site: "A", type: "regular", result: { us: 55, them: 51, ot: 1 } },
  { iso: "2026-12-11T19:30:00-05:00", opp: "St. Elizabeth", site: "H", type: "regular", event: "Silent Night", result: { us: 88, them: 45 } },
  { iso: "2026-12-18T15:00:00-05:00", opp: "Episcopal (VA)", site: "N", place: "Bullis School, Potomac, MD", type: "tournament", event: "Bullis Holiday Classic", result: { us: 56, them: 72 } },
  { iso: "2026-12-19T11:00:00-05:00", opp: "Potomac School (VA)", site: "N", place: "Bullis School, Potomac, MD", type: "tournament", event: "Bullis Holiday Classic", result: { us: 66, them: 80 } },
  { iso: "2026-12-20T10:00:00-05:00", opp: "Benedictine (VA)", site: "N", place: "Bullis School, Potomac, MD", type: "tournament", event: "Bullis Holiday Classic", result: { us: 61, them: 56 } },
  { iso: "2026-12-28T18:15:00-05:00", opp: "Central Dauphin (PA)", site: "N", place: "Widener University, Chester, PA", type: "tournament", event: "Pete and Jameer Nelson Classic", result: { won: false } },
  { iso: "2026-12-30T13:30:00-05:00", opp: "La Salle College HS", site: "H", type: "regular", result: { us: 54, them: 84 } },
  { iso: "2027-01-09T14:00:00-05:00", opp: "Caravel", site: "N", place: "Daskalakis Athletic Center, Drexel University, Philadelphia", type: "regular" },
  { iso: "2027-01-10T12:00:00-05:00", opp: "Woodbury (NJ)", type: "regular" },
  { iso: "2027-01-12T19:30:00-05:00", opp: "Middletown", site: "H", type: "regular" },
  { iso: "2027-01-17T19:00:00-05:00", opp: "Phelps (PA)", type: "regular", tbd: true },
  { iso: "2027-01-21T16:45:00-05:00", opp: "Howard", site: "A", type: "regular" },
  { iso: "2027-01-23T11:30:00-05:00", opp: "Grayson (GA)", type: "regular" },
  { iso: "2027-01-29T19:30:00-05:00", opp: "William Penn", site: "H", type: "regular" },
  { iso: "2027-02-06T17:30:00-05:00", opp: "Sanford", site: "N", place: "Bob Carpenter Center, Newark, DE", type: "regular" },
  { iso: "2027-02-10T18:00:00-05:00", opp: "Odessa", site: "A", type: "regular" },
  { iso: "2027-02-12T19:30:00-05:00", opp: "Conrad", site: "H", type: "regular" },
  { iso: "2027-02-19T19:30:00-05:00", opp: "St. Mark's", site: "H", type: "regular" },
  { iso: "2027-02-23T19:00:00-05:00", opp: "Wilmington Friends", site: "A", type: "regular" },
];

export const opponents = {};

export const scheduleNote = "Read January 1, 2027, from MaxPreps and The Dialog. The school had not posted its own schedule. The score of the December 28 game was not posted. Dates and times can change.";
