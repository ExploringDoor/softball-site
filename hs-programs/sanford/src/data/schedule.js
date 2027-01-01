// THIS SEASON'S SCHEDULE AND RESULTS. Written by _work/convert.py.
// Source: the MaxPreps schedule, read again on January 1, 2027 (page updated December 30, 2026): 5-2, 2-0 in the
// conference, 394 points for and 350 against. Two games were played after the research was done (December 27 and 28).
// MaxPreps lists Salesianum at home on January 30 AND February 6. The Delaware News Journal (November 12, 2026)
// has the SL24 Basketball Classic on February 5 and 6 at the Bob Carpenter Center with Sanford vs Salesianum at
// 5:30 on February 6, so the January 30 row is a leftover and is left out.
// November 28 against Delcastle is listed with no result: it stays out of the record.

export const games = [
  { iso: "2026-11-28T11:30:00-05:00", opp: "Delcastle", site: "H", type: "regular" },
  { iso: "2026-12-04T18:00:00-05:00", opp: "Mount Pleasant", site: "H", type: "regular", result: { us: 58, them: 49 } },
  { iso: "2026-12-08T17:30:00-05:00", opp: "St. Andrew's", site: "H", conf: true, type: "regular", result: { us: 59, them: 25 } },
  { iso: "2026-12-11T17:30:00-05:00", opp: "Tower Hill", site: "H", conf: true, type: "regular", result: { us: 54, them: 43 } },
  { iso: "2026-12-13T11:00:00-05:00", opp: "The Pennington School (NJ)", site: "A", type: "regular", result: { us: 46, them: 60 } },
  { iso: "2026-12-18T18:00:00-05:00", opp: "Odessa", site: "H", type: "regular", result: { us: 66, them: 58 } },
  { iso: "2026-12-27T17:00:00-05:00", opp: "Elizabeth (NJ)", site: "N", place: "Salisbury, Maryland", type: "tournament", event: "Governor's Challenge", result: { us: 48, them: 59 } },
  { iso: "2026-12-28T11:45:00-05:00", opp: "Lebanon (OH)", site: "N", type: "regular", result: { us: 63, them: 56 } },
  { iso: "2027-01-05T17:00:00-05:00", opp: "William Penn", site: "A", type: "regular" },
  { iso: "2027-01-07T18:00:00-05:00", opp: "Tatnall", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-12T17:15:00-05:00", opp: "Wilmington Friends", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-19T17:30:00-05:00", opp: "St. Andrew's", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-22T19:15:00-05:00", opp: "Tower Hill", site: "A", conf: true, type: "regular" },
  { iso: "2027-01-26T17:15:00-05:00", opp: "St. Georges Tech", site: "A", type: "regular" },
  { iso: "2027-01-28T17:15:00-05:00", opp: "Wilmington Friends", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-01T17:15:00-05:00", opp: "Concord", site: "A", type: "regular" },
  { iso: "2027-02-04T17:15:00-05:00", opp: "Conrad", site: "H", type: "regular" },
  { iso: "2027-02-06T17:30:00-05:00", opp: "Salesianum", site: "N", place: "Bob Carpenter Center, Newark", type: "tournament", event: "SL24 Basketball Classic" },
  { iso: "2027-02-09T17:15:00-05:00", opp: "Tatnall", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-11T18:00:00-05:00", opp: "St. Elizabeth", site: "H", type: "regular" },
  { iso: "2027-02-17T17:30:00-05:00", opp: "Middletown", site: "A", type: "regular" },
];


export const opponents = {};

export const scheduleNote = "Dates and times are from the MaxPreps schedule, read January 1, 2027. The coach confirms them before launch.";
