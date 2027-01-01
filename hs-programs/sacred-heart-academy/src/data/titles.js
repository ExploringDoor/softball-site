// CHAMPIONSHIPS. Written by _work/tools/gen.py from research/data.json.
// State: the nine years on the school's athletics page, matched one by one against the KHSAA record
// book (through 2022) and the KHSAA box scores (2021 to 2025). 7th Region: counted from the Sweet 16
// brackets, 13 in all, 12 of them under Donna Bender Moir, which matches the 12 Towne Post printed.
// The Louisville Invitational Tournament is a regular season tournament, so it has no rows here.
// District 27 titles (28 under Moir entering 2025-26, per Towne Post) have no list of years anywhere,
// so they are a sentence on the page (titlesNote) and not rows here.
export const levels = [
  {"key": "state", "label": "State Champions", "short": "State", "plural": "state championships", "one": "state championship"},
  {"key": "region", "label": "7th Region Champions", "short": "7th Region", "plural": "7th Region titles", "one": "7th Region title"},
];

export const titles = [
  {"year": 1976, "season": "1975-76", "level": "state", "opponent": "Butler", "score": "68-55", "site": "EKU Alumni Coliseum, Richmond", "coach": "Bunny Daugherty", "note": "Missy Brown 20, Bollinger 16, Carla Amlung 10 in the final. Donna Bender, a freshman, scored 2. All tournament: Carla Amlung, Missy Brown"},
  {"year": 2002, "season": "2001-02", "level": "state", "opponent": "Jackson County", "score": "57-46", "site": "WKU Diddle Arena, Bowling Green", "coach": "Donna Bender Moir", "record": "37-1", "note": "Carly Ormerod 25, Crystal Kelly 14 in the final. Sweet 16 MVP: Carly Ormerod. 37-1 per a KHSAA feature of 2018"},
  {"year": 2003, "season": "2002-03", "level": "state", "opponent": "Lexington Catholic", "score": "42-40", "site": "WKU Diddle Arena, Bowling Green", "coach": "Donna Bender Moir", "record": "37-1", "note": "Crystal Kelly 14, Carly Ormerod 13 in the final. Sweet 16 MVP: Crystal Kelly. 37-1 per a KHSAA feature of 2018"},
  {"year": 2004, "season": "2003-04", "level": "state", "opponent": "Lexington Catholic", "score": "43-34", "site": "WKU Diddle Arena, Bowling Green", "coach": "Donna Bender Moir", "record": "37-1", "note": "Carly Ormerod 18, Crystal Kelly 12 in the final. Sweet 16 MVP: Carly Ormerod. 37-1 per a KHSAA feature of 2018"},
  {"year": 2021, "season": "2020-21", "level": "state", "opponent": "Marshall County", "score": "49-47", "site": "Rupp Arena, Lexington", "coach": "Donna Bender Moir", "date": "2021-04-10", "record": "25-7", "note": "Triniti Ralston 18, Alexandra Wolff 10, Reagan Bender 8 in the final. Sweet 16 MVP: Josie Gilvin. Attendance 1,735"},
  {"year": 2022, "season": "2021-22", "level": "state", "opponent": "Bullitt East", "score": "64-46", "site": "Rupp Arena, Lexington", "coach": "Donna Bender Moir", "date": "2022-03-12", "record": "36-3", "note": "Reagan Bender 16, Josie Gilvin 15, ZaKiyah Johnson 12, Angelina Pelayo 10 in the final. Sweet 16 MVP: ZaKiyah Johnson, a freshman. Attendance 4,460"},
  {"year": 2023, "season": "2022-23", "level": "state", "opponent": "McCracken County", "score": "68-53", "site": "Rupp Arena, Lexington", "coach": "Donna Bender Moir", "date": "2023-03-11", "record": "36-3", "note": "ZaKiyah Johnson 30 on 12 of 14 shooting, Reagan Bender 19, Angelina Pelayo 17 in the final. Sweet 16 MVP: ZaKiyah Johnson. Attendance 3,774"},
  {"year": 2024, "season": "2023-24", "level": "state", "opponent": "McCracken County", "score": "60-49", "site": "Rupp Arena, Lexington", "coach": "Donna Bender Moir", "date": "2024-03-16", "record": "31-7", "note": "ZaKiyah Johnson 21, Reagan Bender 18, Angelina Pelayo 13 in the final. The first Kentucky team, boys or girls, to win four straight. Sweet 16 MVP: ZaKiyah Johnson. Attendance 3,562"},
  {"year": 2025, "season": "2024-25", "level": "state", "opponent": "George Rogers Clark", "score": "65-60", "site": "Rupp Arena, Lexington", "coach": "Donna Bender Moir", "date": "2025-03-15", "record": "35-3", "note": "ZaKiyah Johnson 21, Tootie Jordan 19 (11 of 13 at the line), Morgan Frey 6 points and 10 rebounds in the final. The first team to win five straight. Sweet 16 MVP: ZaKiyah Johnson. Attendance 4,987"},
  {"year": 1976, "season": "1975-76", "level": "region", "coach": "Bunny Daugherty"},
  {"year": 1995, "season": "1994-95", "level": "region", "coach": "Donna Bender Moir"},
  {"year": 2002, "season": "2001-02", "level": "region", "coach": "Donna Bender Moir"},
  {"year": 2003, "season": "2002-03", "level": "region", "coach": "Donna Bender Moir"},
  {"year": 2004, "season": "2003-04", "level": "region", "coach": "Donna Bender Moir"},
  {"year": 2014, "season": "2013-14", "level": "region", "coach": "Donna Bender Moir", "opponent": "Ballard", "score": "46-39", "date": "2014-03-08"},
  {"year": 2017, "season": "2016-17", "level": "region", "coach": "Donna Bender Moir", "opponent": "DuPont Manual", "score": "59-52", "date": "2017-03-04"},
  {"year": 2020, "season": "2019-20", "level": "region", "coach": "Donna Bender Moir", "opponent": "Christian Academy of Louisville", "score": "60-35", "date": "2020-03-07"},
  {"year": 2021, "season": "2020-21", "level": "region", "coach": "Donna Bender Moir", "opponent": "Central", "score": "54-51", "date": "2021-03-28"},
  {"year": 2022, "season": "2021-22", "level": "region", "coach": "Donna Bender Moir", "opponent": "DuPont Manual", "score": "64-56", "date": "2022-03-05"},
  {"year": 2023, "season": "2022-23", "level": "region", "coach": "Donna Bender Moir", "opponent": "Central", "score": "85-58", "date": "2023-03-04"},
  {"year": 2024, "season": "2023-24", "level": "region", "coach": "Donna Bender Moir", "opponent": "DuPont Manual", "score": "78-50", "site": "Valley High School", "date": "2024-03-09"},
  {"year": 2025, "season": "2024-25", "level": "region", "coach": "Donna Bender Moir", "opponent": "DuPont Manual", "score": "77-61", "date": "2025-03-08"},
];

// Under the table of titles on the Championships page.
export const titlesNote = "District 27: Towne Post counted 28 district titles under Donna Bender Moir entering 2025-26. No list of the years has been published, so they are not in the table. The Louisville Invitational Tournament, a regular season tournament, is not counted as a championship: the Courier Journal called the January 2023 title, 76-50 over DuPont Manual, a record 10th for Sacred Heart.";

// Seasons that ended one step short of a banner.
export const deepRuns = [
  { year: 2020, what: "Sweet 16, first round", note: "32-3 and 7th Region champions. Lost to South Laurel 58-57 at Rupp Arena on March 12. The rest of the tournament was cancelled." },
  { year: 2026, what: "7th Region final", note: "Lost to Assumption 69-51 on March 7, the first season since 2019 that ended before the Sweet 16." },
];
