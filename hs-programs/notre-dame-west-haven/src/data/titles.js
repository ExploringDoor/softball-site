// CHAMPIONSHIPS. Written by _work/convert.py from research/data.json.
// Three kinds, never added together: CIAC state championships (2024 and 2025, from the CIAC's
// own brackets), SCC tournament championships (the conference's champions history) and SCC division
// titles (the conference's divisional champions page). The City of Palms Sunshine Series wins of
// December 2025 and the 2024 trip to Poland are not championships and are not listed here.
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "league", label: "SCC Champions", short: "SCC", plural: "SCC tournament championships", one: "SCC tournament championship" },
  { key: "division", label: "Division Champions", short: "Division", plural: "SCC division titles", one: "SCC division title" },
];

export const titles = [
  {"year": 2010, "season": "2009-10", "level": "division", "coach": "Gary Palladino", "note": "Quinnipiac Division, 7-1", "record": "18-7"},
  {"year": 2017, "season": "2016-17", "level": "division", "coach": "Jason Shea", "note": "Oronoque Division, 8-0", "record": "23-2"},
  {"year": 2019, "season": "2018-19", "level": "division", "coach": "Jason Shea", "note": "Oronoque Division, 8-0", "record": "22-3"},
  {"year": 2020, "season": "2019-20", "level": "division", "coach": "Jason Shea", "note": "Housatonic Division, 8-0"},
  {"year": 2022, "season": "2021-22", "level": "league", "coach": "Jason Shea", "record": "25-2", "opponent": "Fairfield Prep", "score": "53-45", "date": "2022-03-02", "site": "Floyd Little Athletic Center, New Haven"},
  {"year": 2022, "season": "2021-22", "level": "division", "coach": "Jason Shea", "note": "Hammonasset Division, 8-0", "record": "25-2"},
  {"year": 2023, "season": "2022-23", "level": "league", "coach": "Jason Shea", "record": "23-3", "opponent": "Hillhouse", "score": "74-61", "date": "2023-03-02"},
  {"year": 2023, "season": "2022-23", "level": "division", "coach": "Jason Shea", "note": "Hammonasset Division, 8-0", "record": "23-3"},
  {"year": 2024, "season": "2023-24", "level": "state", "coach": "Jason Shea", "record": "28-0", "opponent": "St. Bernard", "score": "52-46", "date": "2024-03-17", "site": "Mohegan Sun Arena", "photos": [{"src": "/photos/2024-state-team.jpg", "w": 1279, "h": 865, "alt": "The 2024 state champions on the floor at Mohegan Sun Arena with the CIAC 2024 Champion sign and the Most Outstanding Player board", "caption": "The 2024 Division I state champions at Mohegan Sun Arena, March 17, 2024. Notre Dame 52, St. Bernard 46, to finish 28-0."}]},
  {"year": 2024, "season": "2023-24", "level": "league", "coach": "Jason Shea", "record": "28-0", "opponent": "Hillhouse", "score": "61-47", "date": "2024-02-28", "site": "M&T Bank Arena, Quinnipiac University"},
  {"year": 2024, "season": "2023-24", "level": "division", "coach": "Jason Shea", "note": "Hammonasset Division, 8-0", "record": "28-0"},
  {"year": 2025, "season": "2024-25", "level": "state", "coach": "Jason Shea", "record": "25-2", "opponent": "St. Bernard", "score": "68-55", "date": "2025-03-15", "site": "Mohegan Sun Arena", "photos": [{"src": "/photos/2025-state-team.jpg", "w": 1400, "h": 1027, "alt": "The 2025 state champions at Mohegan Sun Arena with the CIAC 2025 Champions banner and the championship plaque", "caption": "The 2025 Division I state champions at Mohegan Sun Arena, March 15, 2025. The scoreboard behind them still shows St. Bernard 55."}, {"src": "/photos/state-students.jpg", "w": 1200, "h": 798, "alt": "Players in white with gold medals stand in front of the student section, holding the Division I championship plaque", "caption": "With the student section and the Division I championship plaque, March 15, 2025. No. 23 is Abdou Toure, No. 14 Landon Krygier and No. 22 Jovan Lakaj.", "who": ["Abdou Toure", "Landon Krygier", "Jovan Lakaj"], "pos": "50% 30%"}]},
  {"year": 2025, "season": "2024-25", "level": "league", "coach": "Jason Shea", "record": "25-2", "opponent": "Hillhouse", "score": "62-44", "date": "2025-02-26", "site": "M&T Bank Arena, Quinnipiac University", "photos": [{"src": "/photos/coach-shea-2025-scc.jpg", "w": 860, "h": 800, "alt": "Jason Shea in a green blazer holds the plaque that reads SCC Boys Basketball 2025 Tournament Champions", "caption": "Head coach Jason Shea with the 2025 SCC tournament champions plaque. The school uses this picture of him on its boys basketball page.", "who": ["Jason Shea"], "pos": "45% 25%"}]},
  {"year": 2025, "season": "2024-25", "level": "division", "coach": "Jason Shea", "note": "Hammonasset Division, 8-0", "record": "25-2"},
  {"year": 2026, "season": "2025-26", "level": "league", "coach": "Jason Shea", "record": "22-4", "opponent": "Fairfield Prep", "score": "73-51", "date": "2026-03-02", "site": "M&T Bank Arena, Quinnipiac University", "photos": [{"src": "/photos/2026-scc-cheer.jpg", "w": 1024, "h": 668, "alt": "Four Notre Dame cheerleaders hold the gold SCC boys basketball champions trophy", "caption": "Notre Dame cheerleaders with the SCC boys basketball champions trophy at M&T Bank Arena. From the school’s story on the fifth straight title, March 2, 2026.", "pos": "50% 35%"}]},
  {"year": 2026, "season": "2025-26", "level": "division", "coach": "Jason Shea", "note": "Hammonasset Division, 8-0", "record": "22-4"},
];

// Finals and semifinals that ended without a banner.
export const deepRuns = [
  {"year": 2026, "what": "Division I state semifinal", "note": "No. 6 seed. Beat Stamford 83-32 and East Catholic 60-47, then lost to West Haven 43-42 at the University of Hartford"},
  {"year": 2023, "what": "Division I state semifinal", "note": "No. 3 seed. Beat West Haven 95-61 and Notre Dame-Fairfield 70-68, then lost to Northwest Catholic 73-61 at the University of Hartford"},
  {"year": 2022, "what": "Division I state final", "note": "No. 2 seed. Lost to East Catholic 50-49 at Mohegan Sun Arena on March 20, 2022"},
  {"year": 2021, "what": "SCC Division I playoff final", "note": "Lost to West Haven 69-49"},
  {"year": 2020, "what": "SCC final", "note": "Top seed. Lost to Wilbur Cross 49-48 at the Floyd Little Athletic Center on March 4, 2020"},
  {"year": 2019, "what": "SCC final", "note": "Lost to Wilbur Cross 54-40 on Feb. 27, 2019"},
  {"year": 2017, "what": "SCC final", "note": "Unbeaten until the final: lost to Hillhouse 70-62 before a sellout at Quinnipiac's TD Bank Sports Center on March 1, 2017"},
  {"year": 2003, "what": "Class LL state final", "note": "Lost to Bridgeport Central 58-56"},
  {"year": 2000, "what": "SCC final", "note": "Lost to Wilbur Cross 67-42"},
  {"year": 1998, "what": "Class L state final", "note": "Lost to Crosby 81-72"},
  {"year": 1960, "what": "Class L state final", "note": "Lost to Wilbur Cross 79-58"},
];
