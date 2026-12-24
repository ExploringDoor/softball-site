// CHAMPIONSHIPS. Counted against the sources:
//   11 Friends Schools League titles: the league's own champions table (1982 to
//      2024, Internet Archive) plus the 2026 final (Inquirer, school post).
//   4 PAISAA state titles: the PAISAA champions list.
//   Tournament titles: the school's own archived pages. The 2010-11 season
//      brought two holiday tournament titles, shown as one banner.
export const levels = [
  { key: "state", label: "PAISAA State Champions", short: "PAISAA", plural: "PAISAA state championships", one: "PAISAA state championship", chase: true },
  { key: "league", label: "Friends Schools League Champions", short: "FSL", plural: "Friends Schools League titles", one: "Friends Schools League title", chase: true },
  { key: "tourney", label: "Tournament Champions", short: "Tourney", plural: "in season tournament titles", one: "in season tournament title", chase: false },
];

export const titles = [
  {"year": 1986, "season": "1985-86", "level": "league", "coach": "", "record": "", "opponent": "Friends Select", "score": "58-52"},
  {"year": 2001, "season": "2001-02", "level": "tourney", "coach": "Joe Paris", "record": "", "opponent": "George School", "score": "63-52", "site": "Church Farm School tournament", "note": "Church Farm School tournament"},
  {"year": 2007, "season": "2007-08", "level": "tourney", "coach": "Seth Berger", "record": "13-10", "note": "Battle of the Boarding Schools, at Church Farm School"},
  {"year": 2008, "season": "2008-09", "level": "tourney", "coach": "Seth Berger", "record": "18-6", "note": "Battle of the Boarding Schools, second straight"},
  {"year": 2010, "season": "2010-11", "level": "tourney", "coach": "Seth Berger", "record": "18-10", "note": "Holiday tournaments at the Bullis School and at Trenton Catholic Academy"},
  {"year": 2012, "season": "2011-12", "level": "league", "coach": "Seth Berger", "record": "21-10", "opponent": "Academy of the New Church", "score": "55-46"},
  {"year": 2014, "season": "2013-14", "level": "league", "coach": "Seth Berger", "record": "20-6", "opponent": "Academy of the New Church", "score": "65-39", "site": "Coach Downey Court"},
  {"year": 2015, "season": "2014-15", "level": "league", "coach": "Seth Berger", "record": "25-8", "opponent": "Germantown Friends", "score": "52-44"},
  {"year": 2016, "season": "2015-16", "level": "league", "coach": "Seth Berger", "record": "28-6", "opponent": "Friends' Central", "score": "55-36"},
  {"year": 2016, "season": "2015-16", "level": "state", "coach": "Seth Berger", "record": "28-6", "opponent": "Germantown Academy", "score": "73-65", "site": "Penn Charter"},
  {"year": 2017, "season": "2016-17", "level": "league", "coach": "Seth Berger", "record": "32-2", "opponent": "Shipley", "score": "96-72"},
  {"year": 2017, "season": "2016-17", "level": "state", "coach": "Seth Berger", "record": "32-2", "opponent": "Episcopal Academy", "score": "64-49", "site": "Malvern Prep"},
  {"year": 2018, "season": "2017-18", "level": "league", "coach": "Seth Berger", "record": "24-13", "opponent": "Shipley", "score": "75-57", "site": "Tom Gola Arena, La Salle"},
  {"year": 2019, "season": "2018-19", "level": "league", "coach": "Seth Berger", "record": "29-7", "opponent": "Academy of the New Church", "score": "52-48", "site": "Tom Gola Arena, La Salle"},
  {"year": 2020, "season": "2019-20", "level": "league", "coach": "Seth Berger", "record": "24-7", "opponent": "Academy of the New Church", "score": "69-66", "site": "La Salle"},
  {"year": 2020, "season": "2019-20", "level": "state", "coach": "Seth Berger", "record": "24-7", "opponent": "Malvern Prep", "score": "72-59", "site": "Montgomery County Community College"},
  {"year": 2022, "season": "2021-22", "level": "league", "coach": "Seth Berger", "record": "29-7", "opponent": "Academy of the New Church", "score": "60-52"},
  {"year": 2022, "season": "2021-22", "level": "state", "coach": "Seth Berger", "record": "29-7", "opponent": "Perkiomen School", "score": "46-41", "site": "La Salle"},
  {"year": 2026, "season": "2025-26", "level": "league", "coach": "Seth Berger", "record": "24-7", "opponent": "Academy of the New Church", "score": "64-54", "site": "La Salle"},
];

// Finals and semifinals that did not end with a banner.
export const deepRuns = [
  {"year": 2019, "what": "PAISAA state final", "note": "Lost to Haverford School 67-62 in overtime."},
  {"year": 2015, "what": "PAISAA state final", "note": "Lost to Phelps 50-46 at Malvern Prep."},
  {"year": 2014, "what": "PAISAA state final", "note": "Lost to Hill School 56-50."},
  {"year": 2012, "what": "PAISAA state final", "note": "The first state final in program history. Lost to Friends' Central 66-47."},
  {"year": 2010, "what": "Friends Schools League final", "note": "Lost to Friends' Central 58-45."},
  {"year": 2001, "what": "Friends Schools League final", "note": "Lost to Friends' Central 73-47 at Arcadia."},
  {"year": 1987, "what": "Friends Schools League final", "note": "Lost to Abington Friends 75-66."},
  {"year": 1985, "what": "Friends Schools League final", "note": "Lost to Germantown Friends 55-36."},
  {"year": 2026, "what": "PAISAA semifinal", "note": "No. 1 seed. Lost to Phelps School 75-65."},
  {"year": 2024, "what": "PAISAA semifinal", "note": "Lost at Perkiomen School 71-64 in overtime."},
  {"year": 2018, "what": "PAISAA semifinal", "note": "Lost to Hill School 51-47."},
];
