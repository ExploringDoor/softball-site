// CHAMPIONSHIPS from the school media guide (p. 2-3, 6-27, 84, 151-152), Cal-Hi Sports and MaxPreps.
// minor: a kind of title that is listed with its own count but never added into a total (in season
// tournaments, and the six player first places the guide itself leaves out of its league count).

export const levels = [
  {"key": "national", "label": "National Champions", "short": "National", "plural": "national championships", "one": "national championship"},
  {"key": "state", "label": "State Champions", "short": "State", "plural": "state championships", "one": "state championship"},
  {"key": "regional", "label": "Regional Champions", "short": "Regional", "plural": "regional championships", "one": "regional championship"},
  {"key": "section", "label": "CIF Southern Section Champions", "short": "CIF-SS", "plural": "section championships", "one": "section championship"},
  {"key": "league", "label": "League Champions", "short": "League", "plural": "league titles", "one": "league title"},
  {"key": "six", "label": "Six Player First Place", "short": "Six player", "word": "First place", "plural": "unbeaten six player seasons", "one": "unbeaten six player season", "minor": true},
  {"key": "tournament", "label": "Tournament Champions", "short": "Tournament", "plural": "tournament titles", "one": "tournament title", "minor": true},
];

export const titles = [
  {"year": 1966, "season": "1965-66", "level": "six", "coach": "Eleanor Danhof", "record": "6-0"},
  {"year": 1967, "season": "1966-67", "level": "six", "coach": "Eleanor Danhof", "record": "6-0"},
  {"year": 1968, "season": "1967-68", "level": "six", "coach": "Eleanor Danhof", "record": "7-0"},
  {"year": 1969, "season": "1968-69", "level": "six", "coach": "Eleanor Danhof", "record": "6-0"},
  {"year": 1970, "season": "1969-70", "level": "six", "coach": "Eleanor Danhof", "record": "8-0"},
  {"year": 1971, "season": "1970-71", "level": "six", "coach": "Eleanor Danhof", "record": "8-0"},
  {"year": 1978, "season": "1978-79", "level": "tournament", "coach": "Liz Flikkema", "record": "24-3", "note": "Valley Christian Invitational"},
  {"year": 1978, "season": "1978-79", "level": "tournament", "coach": "Liz Flikkema", "record": "24-3", "note": "Banning Tournament"},
  {"year": 1979, "season": "1978-79", "level": "league", "coach": "Liz Flikkema", "record": "24-3", "note": "Olympic League, tied, 9-1"},
  {"year": 1980, "season": "1979-80", "level": "section", "coach": "Will Libolt", "record": "23-3", "opponent": "Valley Christian (Cerritos)", "score": "57-49", "site": "Long Beach Arena", "date": "1980-03-08", "note": "Division 1-A"},
  {"year": 1980, "season": "1979-80", "level": "league", "coach": "Will Libolt", "record": "23-3", "note": "Olympic League, tied, 9-1"},
  {"year": 1983, "season": "1982-83", "level": "league", "coach": "Will Libolt", "record": "20-2", "note": "Olympic League, 8-0"},
  {"year": 1993, "season": "1993-94", "level": "tournament", "coach": "Barry Tyler", "record": "11-13", "note": "Vivian Webb Tournament"},
  {"year": 2000, "season": "1999-00", "level": "league", "coach": "Bob Reichert", "record": "19-8", "note": "Christian League, tied, 10-2"},
  {"year": 2002, "season": "2001-02", "level": "league", "coach": "Bob Reichert", "record": "15-9", "note": "Christian League, tied, 10-2"},
  {"year": 2003, "season": "2003-04", "level": "tournament", "coach": "Will Libolt", "record": "22-3", "note": "Vivian Webb Invitational"},
  {"year": 2003, "season": "2003-04", "level": "tournament", "coach": "Will Libolt", "record": "22-3", "note": "Woodcrest Christian Lady Royal Invitational"},
  {"year": 2004, "season": "2003-04", "level": "league", "coach": "Will Libolt", "record": "22-3", "note": "Christian League, 9-1"},
  {"year": 2004, "season": "2004-05", "level": "tournament", "coach": "Will Libolt", "record": "19-8", "note": "Knight Time Classic"},
  {"year": 2005, "season": "2004-05", "level": "league", "coach": "Will Libolt", "record": "19-8", "note": "Christian League, 9-1"},
  {"year": 2011, "season": "2010-11", "level": "league", "coach": "Kristen Hoekstra", "record": "24-2", "note": "Ambassador League, 14-0"},
  {"year": 2012, "season": "2011-12", "level": "league", "coach": "Kristen Hoekstra", "record": "19-7", "note": "Ambassador League, 14-0"},
  {"year": 2018, "season": "2018-19", "level": "tournament", "coach": "Danielle Jorgenson", "record": "19-9", "note": "Grizzly Classic"},
  {"year": 2019, "season": "2019-20", "level": "tournament", "coach": "Matt Tumambing", "record": "32-4", "note": "Grizzly Classic"},
  {"year": 2020, "season": "2019-20", "level": "league", "coach": "Matt Tumambing", "record": "32-4", "note": "Ambassador League, 14-0"},
  {"year": 2021, "season": "2020-21", "level": "league", "coach": "Matt Tumambing", "record": "22-3", "note": "Ambassador League, 14-0"},
  {"year": 2021, "season": "2021-22", "level": "tournament", "coach": "Matt Tumambing", "record": "31-5", "note": "Mark Keppel Gary Houston Invitational"},
  {"year": 2021, "season": "2021-22", "level": "tournament", "coach": "Matt Tumambing", "record": "31-5", "note": "Knight Time Classic"},
  {"year": 2022, "season": "2021-22", "level": "league", "coach": "Matt Tumambing", "record": "31-5", "note": "Ambassador League, 14-0"},
  {"year": 2023, "season": "2022-23", "level": "league", "coach": "Matt Tumambing", "record": "27-5", "note": "Ambassador League, 8-0"},
  {"year": 2024, "season": "2023-24", "level": "league", "coach": "Matt Tumambing", "record": "28-5", "note": "Ambassador League, 8-0"},
  {"year": 2024, "season": "2024-25", "level": "tournament", "coach": "Aundre Cummings", "record": "30-2", "note": "Troy Classic"},
  {"year": 2025, "season": "2024-25", "level": "section", "coach": "Aundre Cummings", "record": "30-2", "opponent": "Etiwanda", "score": "65-63", "site": "Toyota Arena, Ontario", "date": "2025-03-01", "note": "Open Division"},
  {"year": 2025, "season": "2024-25", "level": "league", "coach": "Aundre Cummings", "record": "30-2", "note": "Ambassador League"},
  {"year": 2025, "season": "2025-26", "level": "tournament", "coach": "Aundre Cummings", "record": "34-2", "note": "Troy Classic"},
  {"year": 2025, "season": "2025-26", "level": "tournament", "coach": "Aundre Cummings", "record": "34-2", "note": "Mark Keppel Winter Tournament"},
  {"year": 2026, "season": "2025-26", "level": "national", "coach": "Aundre Cummings", "record": "34-2", "note": "No. 1 in the final MaxPreps national rankings, named April 6, 2026", "date": "2026-04-06"},
  {"year": 2026, "season": "2025-26", "level": "state", "coach": "Aundre Cummings", "record": "34-2", "opponent": "Archbishop Mitty", "score": "56-49", "site": "Golden 1 Center, Sacramento", "date": "2026-03-14", "note": "First state title in program history"},
  {"year": 2026, "season": "2025-26", "level": "regional", "coach": "Aundre Cummings", "record": "34-2", "opponent": "Sage Hill", "score": "73-51", "site": "Knights Center", "date": "2026-03-10"},
  {"year": 2026, "season": "2025-26", "level": "league", "coach": "Aundre Cummings", "record": "34-2", "note": "Ambassador League"},
];

export const deepRuns = [
  {"year": 1979, "what": "CIF-SS Division 1-A finalist", "note": "Lost to Culver City 39-40 in overtime, March 9, 1979."},
  {"year": 2020, "what": "CIF-SS Division 4AA finalist", "note": "Lost to Paloma Valley 47-64 at Colony High School, Ontario, February 29, 2020."},
  {"year": 2021, "what": "CIF-SS Division 3AA finalist", "note": "Lost at Sage Hill 55-62, June 11, 2021."},
  {"year": 2022, "what": "CIF-SS Division 2A finalist", "note": "Lost at Santiago (Corona) 65-69."},
  {"year": 2026, "what": "CIF-SS Open Division finalist", "note": "Lost to Sierra Canyon 62-69 at Toyota Arena, February 28, 2026."},
];

