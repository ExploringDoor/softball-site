// THIS SEASON'S SCHEDULE AND RESULTS: Roman Catholic, 2026-27.
// Source: the MaxPreps schedule read on Dec. 24, 2026, with sites and tip times
// for three games taken from the team's own game day posts. MaxPreps lists the
// Dec. 16 win over Cardinal O'Hara twice (also on Dec. 14); it is one game and
// is entered once here. Only nine of the 13 league opponents had dates posted.
// The Nov. 14 date at George School is entered as a scrimmage: the MaxPreps recap of
// the Dec. 16 game gives the record after it as 2-3, which leaves that date out.
//   iso, opp, site "H" / "A" / "N", place, conf, type, event, result, tbd

export const games = [
  { iso: "2026-11-14T13:00:00-05:00", opp: "George School", site: "A", place: "George School, Newtown", type: "scrimmage", result: { us: 75, them: 45 } },
  { iso: "2026-12-05T13:45:00-05:00", opp: "Our Lady of Mount Carmel (MD)", site: "N", place: "Our Lady of Good Counsel HS, Maryland", type: "regular", tbd: true, result: { us: 43, them: 60 } },
  { iso: "2026-12-06T12:00:00-05:00", opp: "Bullis (MD)", site: "N", type: "regular", result: { us: 63, them: 76 } },
  { iso: "2026-12-08T19:00:00-05:00", opp: "Conwell-Egan", site: "A", place: "Conwell-Egan, Fairless Hills", conf: true, type: "regular", result: { us: 64, them: 56 } },
  { iso: "2026-12-11T21:00:00-05:00", opp: "Coatesville", site: "N", place: "Alan Horwitz Sixth Man Center", type: "regular", result: { us: 48, them: 58 } },
  { iso: "2026-12-16T19:00:00-05:00", opp: "Cardinal O'Hara", site: "H", place: "Holy Family University", conf: true, type: "regular", result: { us: 48, them: 38 } },
  { iso: "2026-12-19T18:45:00-05:00", opp: "Pope John Paul II", site: "A", place: "Pope John Paul II HS", type: "regular", result: { us: 67, them: 52 } },
  { iso: "2026-12-21T16:00:00-05:00", opp: "La Salle College HS", site: "A", place: "La Salle College HS, Wyndmoor", conf: true, type: "regular", result: { us: 59, them: 78 } },
  { iso: "2026-12-23T19:00:00-05:00", opp: "Camden (NJ)", site: "A", place: "Camden, New Jersey", type: "regular", result: { us: 59, them: 72 } },
  { iso: "2026-12-27T14:00:00-05:00", opp: "Cristo Rey", site: "H", place: "Site to be posted", type: "regular" },
  { iso: "2027-01-08T19:00:00-05:00", opp: "Father Judge", site: "A", place: "Father Judge, Philadelphia", conf: true, type: "regular" },
  { iso: "2027-01-13T19:00:00-05:00", opp: "Bonner-Prendergast", site: "H", place: "Site to be posted", conf: true, type: "regular" },
  { iso: "2027-01-15T19:00:00-05:00", opp: "Holy Ghost Prep", site: "A", place: "Holy Ghost Prep, Bensalem", type: "regular" },
  { iso: "2027-01-22T19:00:00-05:00", opp: "Devon Prep", site: "H", place: "Site to be posted", conf: true, type: "regular" },
  { iso: "2027-01-29T19:00:00-05:00", opp: "Archbishop Ryan", site: "A", place: "Archbishop Ryan, Philadelphia", conf: true, type: "regular" },
  { iso: "2027-02-01T18:00:00-05:00", opp: "Archbishop Carroll", site: "A", place: "Archbishop Carroll, Radnor", conf: true, type: "regular" },
  { iso: "2027-02-05T19:00:00-05:00", opp: "Archbishop Wood", site: "A", place: "Archbishop Wood, Warminster", conf: true, type: "regular" },
];

// No opponent logos on this site: every team gets a monogram.
export const opponents = {};

export const scheduleNote = "Results and dates are as listed by MaxPreps on December 24, 2026. Four league dates (Neumann-Goretti, St. Joseph's Prep, West Catholic and Lansdale Catholic) had not been posted. Dates and times can change, so check with the school before you travel.";
