// THIS SEASON'S SCHEDULE AND RESULTS (2026-27)
// Source: the MaxPreps schedule page, last updated Dec. 23, 2026, with the first
// five results checked against the school's own recaps on dpathletics.org.
// One row MaxPreps lists (a second game at Cardinal O'Hara on Feb. 1) is left
// out: it looks like a duplicate. See research/REPORT.md.
//   iso     tip time with the UTC offset of the home gym
//   opp     opponent, spelled the same way everywhere
//   site    "H" home, "A" away, "N" neutral
//   conf    true for a Philadelphia Catholic League game
//   result  { us, them } once it is final

export const games = [
  { iso: "2026-12-04T21:00:00-05:00", opp: "Lincoln Park", site: "A", place: "Lincoln Park Performing Arts Charter, Midland", type: "regular", result: { us: 52, them: 63 } },
  { iso: "2026-12-05T16:00:00-05:00", opp: "Sewickley Academy", site: "A", place: "Sewickley Academy", type: "regular", result: { us: 43, them: 45 } },
  { iso: "2026-12-07T19:00:00-05:00", opp: "Sankofa Freedom", site: "H", type: "regular", event: "Home opener", result: { us: 71, them: 39 } },
  { iso: "2026-12-10T19:00:00-05:00", opp: "Father Judge", site: "H", conf: true, type: "regular", result: { us: 35, them: 45 } },
  { iso: "2026-12-12T19:00:00-05:00", opp: "Norristown", site: "H", type: "regular", event: "Bradley Fisher Shootout", result: { us: 69, them: 43 } },
  { iso: "2026-12-16T17:30:00-05:00", opp: "Neumann-Goretti", site: "A", place: "Neumann-Goretti", conf: true, type: "regular", result: { us: 31, them: 59 } },
  { iso: "2026-12-18T19:30:00-05:00", opp: "Reading", site: "H", type: "regular", result: { us: 67, them: 58 } },
  { iso: "2026-12-22T19:00:00-05:00", opp: "Bonner and Prendergast", site: "H", conf: true, type: "regular", result: { us: 48, them: 56 } },
  { iso: "2026-12-28T19:00:00-05:00", opp: "Charlotte Latin (NC)", site: "H", type: "regular" },
  { iso: "2027-01-04T19:00:00-05:00", opp: "Holy Ghost Prep", site: "A", place: "Holy Ghost Prep, Bensalem", type: "regular" },
  { iso: "2027-01-07T19:00:00-05:00", opp: "Lansdale Catholic", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-10T14:30:00-05:00", opp: "Archbishop Wood", site: "A", place: "Archbishop Wood, Warminster", conf: true, type: "regular" },
  { iso: "2027-01-15T19:00:00-05:00", opp: "Archbishop Ryan", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-18T13:30:00-05:00", opp: "Archbishop Carroll", site: "A", place: "Archbishop Carroll, Radnor", conf: true, type: "regular" },
  { iso: "2027-01-22T19:00:00-05:00", opp: "Roman Catholic", site: "A", place: "Roman Catholic", conf: true, type: "regular" },
  { iso: "2027-01-28T19:00:00-05:00", opp: "Conwell-Egan", site: "H", conf: true, type: "regular" },
  { iso: "2027-01-31T19:00:00-05:00", opp: "Cardinal O'Hara", site: "A", place: "Cardinal O'Hara, Springfield", conf: true, type: "regular" },
  { iso: "2027-02-04T19:00:00-05:00", opp: "La Salle College High School", site: "H", conf: true, type: "regular" },
  { iso: "2027-02-07T15:00:00-05:00", opp: "St. Joseph's Prep", site: "H", conf: true, type: "regular" },
];

// No opponent logos were gathered: every opponent shows a monogram.
export const opponents = {};

export const scheduleNote = "Schedule as listed on MaxPreps on Dec. 23, 2026. Dates and times can change, so check with the school before you travel.";
