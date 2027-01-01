// THE SEASON THAT JUST ENDED, 2025-26. Written by _work/convert.py from research/data.json.
// Games from MaxPreps, checked against the school's game stories. Two games have two printed scores
// (College Achieve, Chaney): only who won is shown. "top" is the best scoring line a school story
// printed for that game, which is not always the game's leading scorer.

export const lastSeason = {
  season: "2025-26",
  summary: [
    "15-10, sectional champions, and a night the program will keep: on March 3, 2026 a 79-45 district semifinal win over Buckeye was the 500th of Dru Joyce's career.",
    "DeCarlo Prince passed 1,000 career points on January 23 against Archbishop Hoban at the University of Akron and was second team All-Ohio in Division III. Leigh Cotton was honorable mention. The season ended in the district final at CVCA.",
  ],
  honors: [
    { who: "DeCarlo Prince", what: "Second team All-Ohio, Division III" },
    { who: "Leigh Cotton", what: "Honorable mention All-Ohio, Division III" },
    { who: "Dru Joyce", what: "500th career win, March 3, 2026" },
  ],
  leaders: [
    { label: "Points per game, as printed with the All-Ohio list", who: "DeCarlo Prince", value: "17.0" },
    { label: "Points per game, as printed with the All-Ohio list", who: "Leigh Cotton", value: "12" },
  ],
  games: [
    {"date": "2025-12-02", "opp": "McKinley (Canton)", "site": "N", "us": 59, "them": 68, "top": "DeCarlo Prince 22"},
    {"date": "2025-12-06", "opp": "Euclid", "us": 65, "them": 35},
    {"date": "2025-12-09", "opp": "Padua Franciscan", "us": 54, "them": 49, "top": "DeCarlo Prince 11"},
    {"date": "2025-12-14", "opp": "Garfield Heights", "site": "H", "us": 63, "them": 60, "tag": "Chosen 1's Invitational"},
    {"date": "2025-12-16", "opp": "Lutheran West", "us": 54, "them": 46, "top": "Leigh Cotton 14"},
    {"date": "2025-12-20", "opp": "College Achieve (Asbury Park, NJ)", "site": "N", "won": false},
    {"date": "2025-12-22", "opp": "St. Ignatius", "site": "H", "us": 52, "them": 61, "top": "DeCarlo Prince 16"},
    {"date": "2025-12-27", "opp": "Maysville", "site": "N", "us": 66, "them": 74, "tag": "Shot Clock Invitational"},
    {"date": "2026-01-02", "opp": "Garfield (Akron)", "site": "H", "us": 64, "them": 61, "ot": 1, "top": "Leigh Cotton 19"},
    {"date": "2026-01-04", "opp": "Brunswick", "site": "N", "us": 49, "them": 55, "tag": "Play-by-Play Classic", "top": "DeCarlo Prince 18"},
    {"date": "2026-01-06", "opp": "Cleveland Central Catholic", "site": "H", "us": 57, "them": 49, "top": "DeCarlo Prince 21"},
    {"date": "2026-01-10", "opp": "Chaney (Youngstown)", "site": "A", "won": false, "top": "DeCarlo Prince 23"},
    {"date": "2026-01-13", "opp": "CVCA", "site": "A", "us": 62, "them": 52, "top": "DeCarlo Prince 28"},
    {"date": "2026-01-18", "opp": "Archbishop Moeller", "site": "N", "us": 46, "them": 42, "tag": "Flyin' to the Hoop", "top": "Leigh Cotton 18"},
    {"date": "2026-01-20", "opp": "Lutheran East", "site": "A", "us": 55, "them": 78, "top": "Justin Robinson 20"},
    {"date": "2026-01-23", "opp": "Archbishop Hoban", "site": "N", "us": 58, "them": 51, "top": "Leigh Cotton 16"},
    {"date": "2026-01-30", "opp": "St. Edward", "site": "A", "us": 57, "them": 70},
    {"date": "2026-02-06", "opp": "Walsh Jesuit", "site": "H", "us": 54, "them": 53},
    {"date": "2026-02-10", "opp": "Shaker Heights", "site": "A", "us": 66, "them": 78},
    {"date": "2026-02-13", "opp": "Louisville", "site": "H", "us": 54, "them": 45, "top": "DeCarlo Prince 15"},
    {"date": "2026-02-17", "opp": "Ursuline (Youngstown)", "site": "A", "us": 61, "them": 48},
    {"date": "2026-02-19", "opp": "Canton Central Catholic", "site": "H", "us": 82, "them": 52, "top": "DeCarlo Prince 32"},
    {"date": "2026-02-27", "opp": "Wooster", "site": "H", "us": 71, "them": 41, "tag": "Sectional final", "post": true, "top": "DeCarlo Prince 18"},
    {"date": "2026-03-03", "opp": "Buckeye (Medina)", "site": "H", "us": 79, "them": 45, "tag": "District semifinal", "post": true, "top": "Aidan Reynolds 17"},
    {"date": "2026-03-07", "opp": "CVCA", "site": "A", "us": 54, "them": 72, "tag": "District final", "post": true},
  ],
};
