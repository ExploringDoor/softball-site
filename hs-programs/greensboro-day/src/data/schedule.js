// THIS SEASON, 2026-27. Written by _work/convert.py from research/data.json (schedule2026_27).
// Source: the MaxPreps schedule, last updated January 1, 2027 (the school's own schedule page could not be read).
// MaxPreps prints no gyms and marks a game only "vs" or "@": site is "H" only for the two games a second source
// places at Greensboro Day (Davidson Day, Cannon School), "A" for "@", "N" for the tournaments, and left out otherwise.
// All times Eastern, Fort Myers included. January 16 is printed as 9:00 AM by MaxPreps and was not confirmed: time open.
export const games = [
  { iso: "2026-11-07T16:30:00-05:00", opp: "Concord Academy", type: "regular", result: { us: 65, them: 42 } },
  { iso: "2026-11-10T18:00:00-05:00", opp: "Burlington Christian Academy", type: "regular", conf: true, result: { us: 72, them: 53 } },
  { iso: "2026-11-14T15:30:00-05:00", opp: "Christ School", type: "regular", result: { us: 66, them: 56 } },
  { iso: "2026-11-17T17:30:00-05:00", opp: "North Raleigh Christian Academy", site: "A", type: "regular", result: { us: 85, them: 45 } },
  { iso: "2026-11-19T19:00:00-05:00", opp: "Gaston Christian", type: "regular", result: { us: 74, them: 51 } },
  { iso: "2026-11-21T16:00:00-05:00", opp: "Ridge View (Columbia, S.C.)", type: "regular", result: { us: 75, them: 56 } },
  { iso: "2026-11-23T18:00:00-05:00", opp: "GRACE Christian (Raleigh)", type: "regular", result: { us: 59, them: 47 } },
  { iso: "2026-11-24T18:30:00-05:00", opp: "Davidson Day", site: "H", type: "regular", result: { us: 65, them: 59 } },
  { iso: "2026-11-28T15:00:00-05:00", opp: "Ambassador Christian School", type: "regular", result: { us: 76, them: 54 } },
  { iso: "2026-12-01T19:00:00-05:00", opp: "Forsyth Country Day", site: "A", type: "regular", conf: true, result: { us: 60, them: 57 } },
  { iso: "2026-12-04T18:00:00-05:00", opp: "Calvary Day School", type: "regular", conf: true, result: { us: 71, them: 54 } },
  { iso: "2026-12-05T19:30:00-05:00", opp: "Charlotte Christian", type: "regular", result: { us: 64, them: 39 } },
  { iso: "2026-12-08T17:00:00-05:00", opp: "Cannon School", site: "H", type: "regular", result: { us: 74, them: 59 } },
  { iso: "2026-12-11T18:30:00-05:00", opp: "Ravenscroft", site: "A", type: "regular", result: { us: 65, them: 32 } },
  { iso: "2026-12-12T17:30:00-05:00", opp: "Northeast Guilford", type: "regular", result: { us: 70, them: 32 } },
  { iso: "2026-12-18T19:00:00-05:00", opp: "Lehigh (Lehigh Acres, Fla.)", site: "N", type: "tournament", place: "Fort Myers, Florida", event: "City of Palms Classic", result: { us: 82, them: 41 } },
  { iso: "2026-12-20T14:30:00-05:00", opp: "Calvary Christian Academy (Fort Lauderdale, Fla.)", site: "N", type: "tournament", place: "Fort Myers, Florida", event: "City of Palms Classic", result: { us: 64, them: 72 } },
  { iso: "2026-12-22T15:45:00-05:00", opp: "Providence School (Jacksonville, Fla.)", site: "N", type: "tournament", place: "Fort Myers, Florida", event: "City of Palms Classic", result: { us: 70, them: 52 } },
  { iso: "2026-12-23T11:15:00-05:00", opp: "Bartlett (Bartlett, Tenn.)", site: "N", type: "tournament", place: "Fort Myers, Florida", event: "City of Palms Classic, fifth place game", result: { us: 60, them: 50 } },
  { iso: "2026-12-26T15:30:00-05:00", opp: "The Burlington School", site: "N", type: "tournament", event: "John Wall Holiday Invitational", result: { us: 54, them: 42 } },
  { iso: "2026-12-28T18:30:00-05:00", opp: "New Garden Friends School", site: "N", type: "tournament", place: "Greensboro Coliseum Special Events Center", event: "AAR Invitational, first round", result: { us: 46, them: 38 } },
  { iso: "2026-12-29T18:00:00-05:00", opp: "Caldwell Academy", site: "N", type: "tournament", place: "Greensboro Coliseum Special Events Center", event: "AAR Invitational, semifinal", result: { us: 50, them: 44 } },
  { iso: "2026-12-30T19:30:00-05:00", opp: "Dudley", site: "N", type: "tournament", place: "Greensboro Coliseum Special Events Center", event: "AAR Invitational, championship game", result: { us: 73, them: 38 } },
  { iso: "2027-01-02T18:30:00-05:00", opp: "West Forsyth", type: "regular" },
  { iso: "2027-01-08T19:00:00-05:00", opp: "Wesleyan Christian Academy", site: "A", type: "regular", conf: true },
  { iso: "2027-01-09T13:00:00-05:00", opp: "Ballard (Louisville, Ky.)", type: "regular" },
  { iso: "2027-01-12T19:00:00-05:00", opp: "High Point Christian Academy", site: "A", type: "regular", conf: true },
  { iso: "2027-01-14T19:00:00-05:00", opp: "Forsyth Country Day", type: "regular", conf: true },
  { iso: "2027-01-16T19:00:00-05:00", opp: "Archbishop Wood (Warminster, Pa.)", type: "regular", tbd: true },
  { iso: "2027-01-19T18:00:00-05:00", opp: "Calvary Day School", site: "A", type: "regular", conf: true },
  { iso: "2027-01-22T18:00:00-05:00", opp: "Caldwell Academy", type: "regular", conf: true },
  { iso: "2027-01-26T19:00:00-05:00", opp: "Burlington Christian Academy", site: "A", type: "regular", conf: true },
  { iso: "2027-01-27T20:00:00-05:00", opp: "Page", site: "A", type: "regular" },
  { iso: "2027-01-29T18:00:00-05:00", opp: "Westchester Country Day", site: "A", type: "regular", conf: true },
  { iso: "2027-02-02T18:00:00-05:00", opp: "Wesleyan Christian Academy", type: "regular", conf: true },
  { iso: "2027-02-05T19:00:00-05:00", opp: "High Point Christian Academy", type: "regular", conf: true },
];

export const opponents = {};

export const scheduleNote = "Schedule and results as MaxPreps lists them, read January 1, 2027. MaxPreps prints no gyms, so a game is marked home or away only where a source says so. Check the school's own schedule before you travel.";
