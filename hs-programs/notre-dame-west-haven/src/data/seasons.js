// EVERY SEASON. Written by _work/convert.py from research/data.json.
// 2003-04 to 2025-26: the Southern Connecticut Conference's own FINAL standings, one file a year.
// league is the record in the team's SCC division (the page heads that column "Division").
// 2004-05 and 2012-13 are on MaxPreps only and 2019-20 is printed three ways: those records stay
// in the note and are not counted. Before 2003-04 only the seasons that reached a state or league
// final were found, plus 1996-97 from the coach's school bio.
export const seasons = [
  {"season": "1959-60", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "Class L state final: lost to Wilbur Cross 79-58", "note": "The 1960 team is in the school's Athletic Hall of Fame"},
  {"season": "1996-97", "w": 17, "l": 8, "coach": "", "league": "", "finish": "", "postseason": "", "note": "Record from the coach's school bio. Jason Shea, class of 1997, was captain"},
  {"season": "1997-98", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "Class L state final: lost to Crosby 81-72"},
  {"season": "1999-00", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "SCC final: lost to Wilbur Cross 67-42"},
  {"season": "2002-03", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "Class LL state final: lost to Bridgeport Central 58-56"},
  {"season": "2003-04", "w": 5, "l": 15, "coach": "", "league": "1-9", "finish": "", "postseason": ""},
  {"season": "2004-05", "w": null, "l": null, "coach": "Gary Palladino", "league": "", "finish": "", "postseason": "", "note": "11-9 per MaxPreps, the only source"},
  {"season": "2005-06", "w": 6, "l": 14, "coach": "", "league": "1-7", "finish": "", "postseason": ""},
  {"season": "2006-07", "w": 12, "l": 9, "coach": "Gary Palladino", "league": "2-6", "finish": "", "postseason": ""},
  {"season": "2007-08", "w": 21, "l": 4, "coach": "Gary Palladino", "league": "6-2", "finish": "", "postseason": ""},
  {"season": "2008-09", "w": 18, "l": 7, "coach": "Gary Palladino", "league": "6-2", "finish": "", "postseason": "", "note": "19-7 per MaxPreps"},
  {"season": "2009-10", "w": 18, "l": 7, "coach": "Gary Palladino", "league": "7-1", "finish": "Quinnipiac Division champions", "postseason": ""},
  {"season": "2010-11", "w": 10, "l": 12, "coach": "Gary Palladino", "league": "2-6", "finish": "", "postseason": ""},
  {"season": "2011-12", "w": 1, "l": 19, "coach": "Gary Palladino", "league": "1-7", "finish": "", "postseason": ""},
  {"season": "2012-13", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "", "note": "15-8 per MaxPreps, the only source"},
  {"season": "2013-14", "w": 14, "l": 9, "coach": "Jason Shea", "league": "4-4", "finish": "", "postseason": "", "note": "Jason Shea's first season as head coach"},
  {"season": "2014-15", "w": 13, "l": 11, "coach": "Jason Shea", "league": "2-6", "finish": "", "postseason": "Class L state tournament: 1-1"},
  {"season": "2015-16", "w": 18, "l": 6, "coach": "Jason Shea", "league": "5-3", "finish": "", "postseason": ""},
  {"season": "2016-17", "w": 23, "l": 2, "coach": "Jason Shea", "league": "8-0", "finish": "Oronoque Division champions", "postseason": "SCC final: lost to Hillhouse 70-62. Class LL state tournament: 1-1", "note": "20-0 in the regular season"},
  {"season": "2017-18", "w": 17, "l": 8, "coach": "Jason Shea", "league": "6-2", "finish": "", "postseason": ""},
  {"season": "2018-19", "w": 22, "l": 3, "coach": "Jason Shea", "league": "8-0", "finish": "Oronoque Division champions", "postseason": "SCC final: lost to Wilbur Cross 54-40"},
  {"season": "2019-20", "w": null, "l": null, "coach": "Jason Shea", "league": "8-0", "finish": "Housatonic Division champions", "postseason": "SCC final: lost to Wilbur Cross 49-48. The state tournament was canceled", "note": "21-2 per New England Recruiting Report, 20-6 per MaxPreps"},
  {"season": "2020-21", "w": 10, "l": 3, "coach": "Jason Shea", "league": "6-2", "finish": "", "postseason": "SCC Division I playoff final: lost to West Haven 69-49", "note": "Shortened season. 14-4 per MaxPreps"},
  {"season": "2021-22", "w": 25, "l": 2, "coach": "Jason Shea", "league": "8-0", "finish": "SCC and Hammonasset Division champions", "postseason": "Division I state final: lost to East Catholic 50-49"},
  {"season": "2022-23", "w": 23, "l": 3, "coach": "Jason Shea", "league": "8-0", "finish": "SCC and Hammonasset Division champions", "postseason": "Division I state semifinal: lost to Northwest Catholic 73-61"},
  {"season": "2023-24", "w": 28, "l": 0, "coach": "Jason Shea", "league": "8-0", "finish": "Division I state, SCC and Hammonasset Division champions", "postseason": "Won the Division I state final, 52-46 over St. Bernard"},
  {"season": "2024-25", "w": 25, "l": 2, "coach": "Jason Shea", "league": "8-0", "finish": "Division I state, SCC and Hammonasset Division champions", "postseason": "Won the Division I state final, 68-55 over St. Bernard", "note": "Ranked 65th in the country by MaxPreps"},
  {"season": "2025-26", "w": 22, "l": 4, "coach": "Jason Shea", "league": "8-0", "finish": "SCC and Hammonasset Division champions", "postseason": "Division I state semifinal: lost to West Haven 43-42"},
];

// No source prints an all time record.
export const programBase = null;

// Game by game, where a source has the games. 2023-24: the scores the school printed on its own
// photo gallery pages, the SCC's tournament story and the CIAC bracket (17 of the 28 games). The other 11 are wins without a score, with their dates and
// opponents from the school's gallery pages (4) and MaxPreps (7): MaxPreps' scores that season do not all match the school's.
// 2024-25, 2022-23 and 2021-22: the league final and the state bracket.
export const seasonDetail = {
  "2023-24": {
    summary: ["28-0. The first boys basketball state championship in school history came at the end of an unbeaten season, in the program's fifth state final.", "The Green Knights won the Hammonasset Division at 8-0, beat Hillhouse 61-47 before 2,116 at M&T Bank Arena for a third straight SCC title, and beat St. Bernard 52-46 at Mohegan Sun Arena on March 17, 2024.", "All 28 games are below. Seventeen have a score the school, the conference or the CIAC printed. The other eleven are listed as wins without one: the school’s photo galleries and MaxPreps give the dates and opponents, but MaxPreps’ scores from that season do not all match the school’s own."],
    honors: [{"who": "Abdou Toure", "what": "SCC Player of the Year and SCC tournament Most Outstanding Player"}, {"who": "Travis Upchurch Jr.", "what": "Most outstanding player of the Division I state final: 15 points, 7 assists, 5 rebounds"}, {"who": "Landon Krygier, Abdou Toure, Travis Upchurch Jr.", "what": "First team All-SCC"}, {"who": "Colin Garretson", "what": "Second team All-SCC"}],
    games: [
      {"date": "2023-12-16", "opp": "Bunnell", "site": "H", "won": true, "tag": "Score not posted"},
      {"date": "2023-12-19", "opp": "West Haven", "site": "H", "us": 65, "them": 52},
      {"date": "2023-12-22", "opp": "Shelton", "site": "A", "won": true, "tag": "Score not posted"},
      {"date": "2023-12-23", "opp": "Holy Cross", "site": "A", "won": true, "tag": "Score not posted"},
      {"date": "2023-12-27", "opp": "St. Joseph Regional (N.J.)", "won": true, "tag": "Score not posted"},
      {"date": "2023-12-28", "opp": "Bishop Guertin (N.H.)", "won": true, "tag": "Score not posted"},
      {"date": "2024-01-02", "opp": "Foran", "site": "A", "us": 57, "them": 29},
      {"date": "2024-01-05", "opp": "Daniel Hand", "site": "H", "us": 77, "them": 64},
      {"date": "2024-01-09", "opp": "Hamden", "site": "H", "won": true, "tag": "Score not posted"},
      {"date": "2024-01-11", "opp": "Fairfield Prep", "site": "H", "us": 94, "them": 36},
      {"date": "2024-01-15", "opp": "Wilbur Cross", "site": "A", "won": true, "tag": "Score not posted"},
      {"date": "2024-01-17", "opp": "Xavier", "site": "H", "us": 83, "them": 49},
      {"date": "2024-01-23", "opp": "West Haven", "site": "A", "won": true, "tag": "Score not posted"},
      {"date": "2024-01-27", "opp": "Shelton", "site": "H", "won": true, "tag": "Score not posted"},
      {"date": "2024-01-30", "opp": "Foran", "site": "H", "us": 77, "them": 40},
      {"date": "2024-02-02", "opp": "Daniel Hand", "site": "A", "us": 64, "them": 53},
      {"date": "2024-02-06", "opp": "Hamden", "site": "A", "won": true, "tag": "Score not posted"},
      {"date": "2024-02-09", "opp": "Fairfield Prep", "site": "A", "us": 71, "them": 44},
      {"date": "2024-02-14", "opp": "Wilbur Cross", "site": "H", "us": 76, "them": 65, "tag": "Senior night"},
      {"date": "2024-02-16", "opp": "Xavier", "site": "A", "won": true, "tag": "Score not posted"},
      {"date": "2024-02-22", "opp": "Fairfield Prep", "us": 73, "them": 50, "tag": "SCC first round"},
      {"date": "2024-02-24", "opp": "North Haven", "site": "N", "us": 68, "them": 40, "tag": "SCC quarterfinal, at Branford"},
      {"date": "2024-02-26", "opp": "Daniel Hand", "site": "N", "us": 58, "them": 39, "tag": "SCC semifinal, at Shelton"},
      {"date": "2024-02-28", "opp": "Hillhouse", "site": "N", "us": 61, "them": 47, "tag": "SCC final, M&T Bank Arena"},
      {"date": "2024-03-07", "opp": "Greenwich", "site": "H", "us": 70, "them": 34, "tag": "State second round"},
      {"date": "2024-03-11", "opp": "Waterbury Career Academy", "site": "N", "us": 80, "them": 70, "tag": "State quarterfinal, University of New Haven"},
      {"date": "2024-03-13", "opp": "Notre Dame-Fairfield", "site": "N", "us": 73, "them": 71, "ot": 2, "tag": "State semifinal, University of Hartford"},
      {"date": "2024-03-17", "opp": "St. Bernard", "site": "N", "us": 52, "them": 46, "tag": "State final, Mohegan Sun Arena"},
    ],
  },
  "2024-25": {
    summary: ["25-2, a second straight Division I state championship and a fourth straight SCC title.", "The games below have a score from the CIAC bracket, the conference or a published story. The rest of the regular season is on MaxPreps only."],
    honors: [{"who": "Abdou Toure", "what": "Connecticut Gatorade Player of the Year, SCC Player of the Year, SCC tournament Most Outstanding Player"}, {"who": "Landon Krygier", "what": "All-State, first team All-SCC"}, {"who": "Quincy Dormevil", "what": "Second team All-SCC"}],
    games: [
      {"date": "2024-12-23", "opp": "Hillhouse", "site": "N", "us": 66, "them": 43, "tag": "The Day Holiday Classic, Mohegan Sun Arena"},
      {"date": "2025-02-26", "opp": "Hillhouse", "site": "N", "us": 62, "them": 44, "tag": "SCC final, M&T Bank Arena"},
      {"date": "2025-03-04", "opp": "Conard", "site": "H", "us": 79, "them": 34, "tag": "State second round"},
      {"date": "2025-03-06", "opp": "Windsor", "site": "N", "us": 86, "them": 65, "tag": "State quarterfinal, University of New Haven"},
      {"date": "2025-03-10", "opp": "Notre Dame-Fairfield", "site": "N", "us": 68, "them": 61, "tag": "State semifinal, Floyd Little Athletic Center"},
      {"date": "2025-03-15", "opp": "St. Bernard", "site": "N", "us": 68, "them": 55, "tag": "State final, Mohegan Sun Arena"},
    ],
  },
  "2022-23": {
    summary: ["23-3 and a second straight SCC title, 74-61 over Hillhouse. The season ended in the Division I state semifinals. Listed below are the league final and the state games, with the conference's and the CIAC's own scores."],
    honors: [{"who": "Mekhi Conner", "what": "SCC Player of the Year"}, {"who": "Mekhi Conner, Timaury Gay, Tajae Jones", "what": "First team All-SCC"}, {"who": "Abdou Toure", "what": "Second team All-SCC"}],
    games: [
      {"date": "2023-03-02", "opp": "Hillhouse", "us": 74, "them": 61, "tag": "SCC final"},
      {"date": "2023-03-08", "opp": "West Haven", "us": 95, "them": 61, "tag": "State second round", "site": "H"},
      {"date": "2023-03-10", "opp": "Notre Dame-Fairfield", "us": 70, "them": 68, "tag": "State quarterfinal, Floyd Little Athletic Center", "site": "N"},
      {"date": "2023-03-15", "opp": "Northwest Catholic", "us": 61, "them": 73, "tag": "State semifinal, University of Hartford", "site": "N"},
    ],
  },
  "2021-22": {
    summary: ["25-2. The first SCC championship in school history, 53-45 over Fairfield Prep, then a run to the Division I state final, lost to East Catholic by a point. Listed below are the league final and the state games, with the conference's and the CIAC's own scores."],
    honors: [{"who": "Jason Shea", "what": "SCC Coach of the Year"}, {"who": "Mekhi Conner, Timaury Gay, Andrew Lazarre", "what": "First team All-SCC"}, {"who": "Jordan Elliott, Tajae Jones", "what": "Second team All-SCC"}],
    games: [
      {"date": "2022-03-02", "opp": "Fairfield Prep", "us": 53, "them": 45, "tag": "SCC final, Floyd Little Athletic Center", "site": "N"},
      {"date": "2022-03-10", "opp": "Danbury", "us": 83, "them": 53, "tag": "State second round", "site": "H"},
      {"date": "2022-03-14", "opp": "Notre Dame-Fairfield", "us": 77, "them": 47, "tag": "State quarterfinal", "site": "H"},
      {"date": "2022-03-16", "opp": "Windsor", "us": 60, "them": 57, "tag": "State semifinal, New Britain", "site": "N"},
      {"date": "2022-03-20", "opp": "East Catholic", "us": 49, "them": 50, "tag": "State final, Mohegan Sun Arena", "site": "N"},
    ],
  },
};
