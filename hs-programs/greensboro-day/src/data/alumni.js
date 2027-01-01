// ALUMNI. Written by _work/convert.py from research/data.json (alumni). 84 rows in the research:
// 13 on a college roster this season, 9 pros shown here, three coaches, and the rest who played in college.
// A row says only what the player did at Greensboro Day and after it.
export const portraits = {
  "Justin Gainey": { src: "/photos/alumni/justin-gainey.jpg", pos: "50% 12%", from: "college", url: "https://gopack.com/sports/mens-basketball/roster/coaches/justin-gainey/5272" },
  "Ace Flagg": { src: "/photos/alumni/ace-flagg.jpg", pos: "50% 12%", from: "college", url: "https://goblackbears.com/sports/mens-basketball/roster/ace-flagg/13322" },
  "Jaydon Young": { src: "/photos/alumni/jaydon-young.jpg", pos: "50% 12%", from: "college", url: "https://goheels.com/sports/mens-basketball/roster/jaydon-young/28586" },
  "Tyler Lundblade": { src: "/photos/alumni/tyler-lundblade.jpg", pos: "50% 12%", from: "college", url: "https://utsports.com/sports/mens-basketball/roster/tyler-lundblade/23147" },
  "Nik Graves": { src: "/photos/alumni/nik-graves.jpg", pos: "50% 12%", from: "college", url: "https://gocreighton.com/sports/mens-basketball/roster/nik-graves/8576" },
  "John Newman III": { src: "/photos/alumni/john-newman-iii.jpg", pos: "50% 22%", from: "commons", author: "SneakinDeacon", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", url: "https://commons.wikimedia.org/wiki/File:John_Newman_III_(cropped).jpg" },
  "Konrad Wysocki": { src: "/photos/alumni/konrad-wysocki.jpg", pos: "50% 15%", from: "commons", author: "Wysockifan", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", url: "https://commons.wikimedia.org/wiki/File:Konrad_Wysocki_2010.jpg" },
};

// "Over 90 players have gone on to play at the collegiate level including 43 of 63 (68%) graduates since 2013":
// the school's release of March 9, 2026, on GreensboroSports.com.
export const collegeCount = { when: "March 9, 2026" };

// The day the latest lines were read.
export const alumniAsOf = "2027-01-01";

// On a college roster in 2026-27, each with the latest box score line found (December 16 to 30, 2026).
export const college = [
  { name: "Julian Adigun", classOf: 2026, school: "Harvard", level: "NCAA Division I", pos: "C", year: "Fr.", season: "2.1 points, 1.7 rebounds, 1.1 blocks in 10.3 minutes over 14 games", note: "Best Defensive Player and All-PTAC on the 36-2 state champions of 2025-26" },
  { name: "Marty Giant", classOf: 2026, school: "UNC Greensboro", level: "NCAA Division I", pos: "G", year: "Fr.", season: "4.4 points, 1.1 rebounds, 0.9 assists in 14.0 minutes over 14 games", url: "https://uncgspartans.com/sports/mens-basketball/roster/martin-giant/6359", note: "All-PTAC and the Coaches Award on the 36-2 state champions of 2025-26" },
  { name: "Ace Flagg", classOf: 2025, school: "Maine", level: "NCAA Division I", pos: "F", year: "So.", line: "7 points, 8 rebounds, 1 block at Brown", lineDate: "2026-12-29", season: "6.4 points, 3.4 rebounds, 2.0 assists in 26.6 minutes over 16 games", url: "https://goblackbears.com/sports/mens-basketball/roster/ace-flagg/13322", note: "Played for the Bengals in 2024-25, a state championship season" },
  { name: "Addison Newkirk", classOf: 2025, school: "Washington and Lee", level: "NCAA Division III", pos: "F", year: "So.", line: "7 points, 7 rebounds, 3 assists vs DePauw", lineDate: "2026-12-30", season: "10.5 points, 9.9 rebounds, 1.5 assists in 33.4 minutes over 11 games, 11 starts", url: "https://generalssports.com/sports/mens-basketball/roster/addison-newkirk/18067", note: "State champion with the Bengals in 2023 and 2025, per Washington and Lee" },
  { name: "Jaden Palmore", classOf: 2025, school: "Lynchburg", level: "NCAA Division III", pos: "G", year: "So.", line: "2 points, 4 rebounds, 4 assists, 2 steals vs Methodist", lineDate: "2026-12-16", season: "4.2 points, 2.6 rebounds, 3.0 assists in 15.9 minutes over 10 games, 1 start", url: "https://lynchburgsports.com/sports/mens-basketball/roster/jaden-palmore/9213", note: "Two-time state champion, per Lynchburg" },
  { name: "Will Otto", classOf: 2024, school: "Emory", level: "NCAA Division III", pos: "G", year: "Jr.", season: "5.0 points, 1.7 rebounds, 1.7 assists in 16.3 minutes over 3 games, 1 start", url: "https://emoryathletics.com/sports/mens-basketball/roster/will-otto/10784" },
  { name: "Jaydon Young", classOf: 2023, school: "North Carolina", level: "NCAA Division I", pos: "G", year: "Sr.", line: "9 points, 5 rebounds vs California", lineDate: "2026-12-30", season: "7.8 points, 1.8 rebounds, 1.1 assists in 17.3 minutes over 14 games", url: "https://goheels.com/sports/mens-basketball/roster/jaydon-young/28586", note: "Scored 23 in the 2023 state final. NCISAA All-State in 2023, HAECO Invitational MVP in 2021 and 2022" },
  { name: "Joe Bachman", classOf: 2023, school: "Randolph-Macon", level: "NCAA Division III", pos: "F", year: "Sr.", line: "3 points, 3 rebounds vs Scranton", lineDate: "2026-12-29", season: "2.7 points, 1.8 rebounds in 9.7 minutes over 11 games, 7 starts", url: "https://rmcathletics.com/sports/mens-basketball/roster/joe-bachman/15982", note: "NCISAA All-State in 2023" },
  { name: "Tyler Lundblade", classOf: 2021, school: "Tennessee", level: "NCAA Division I", pos: "G", year: "Sixth year", line: "3 points, 1 rebound vs Norfolk State", lineDate: "2026-12-29", season: "6.0 points, 2.0 rebounds, 0.8 assists in 17.8 minutes over 14 games", url: "https://utsports.com/sports/mens-basketball/roster/tyler-lundblade/23147", note: "Played for the 24-6 Bengals of 2020-21" },
  { name: "Alphonso Hopkins", school: "Guilford", level: "NCAA Division III", pos: "G", year: "Jr.", url: "https://guilfordquakers.com/sports/mens-basketball/roster/alphonso-hopkins/18185" },
  { name: "Michael Zanoni", school: "Penn", level: "NCAA Division I", pos: "G/F", year: "Sr.", line: "10 points, 2 rebounds at Michigan State", lineDate: "2026-12-29", season: "20.9 points, 3.0 rebounds, 1.1 assists in 33.8 minutes over 15 games, 15 starts", url: "https://pennathletics.com/sports/mens-basketball/roster/michael-zanoni/25798" },
  { name: "Reid Carrier", school: "Sewanee", level: "NCAA Division III", pos: "G", year: "Sr.", line: "2 points, 2 rebounds, 3 assists vs Penn College", lineDate: "2026-12-30", season: "10.9 points, 2.8 rebounds, 3.7 assists in 28.4 minutes over 12 games, 10 starts", url: "https://sewaneetigers.com/sports/mens-basketball/roster/reid-carrier/10444", note: "Scored 14 in the 2023 state final" },
  { name: "Vernon Collins Jr.", school: "UNC Greensboro", level: "NCAA Division I", pos: "F", year: "Gr.", season: "2.7 points, 3.3 rebounds in 12.5 minutes over 15 games, 7 starts", url: "https://uncgspartans.com/sports/mens-basketball/roster/vernon-collins-jr-/6368", note: "His senior team at Greensboro Day went 32-4 and reached the state final, per UNC Greensboro" },
];

// Everyone who turned pro.
export const pros = [
  { name: "Wayne Robinson", classOf: 1976, league: "NBA", detail: "Picked 31st overall in the 1980 NBA Draft by the Los Angeles Lakers and played 81 games for the Detroit Pistons in 1980-81, then in Italy and for Real Madrid. Scored 1,283 points at Virginia Tech" },
  { name: "Johnny Thomas", league: "G League", detail: "Drafted 17th overall by the Springfield Armor of the NBA Development League. Played at NC State and Marshall, and with the Harlem Globetrotters. Little Four MVP in 2006" },
  { name: "KJ Garland", classOf: 2003, league: "G League", detail: "UNC Asheville. Listed by the school among its NBA G League alumni" },
  { name: "Jaleel Roberts", classOf: 2011, league: "G League and overseas", detail: "The second overall pick of the 2016 NBA Development League draft, by the Santa Cruz Warriors, after four years at UNC Asheville. Later played in Australia, Romania, the Dominican Republic, Indonesia and Mexico" },
  { name: "John Newman III", classOf: 2018, league: "Overseas", detail: "Kortrijk Spurs in Belgium in 2024-25 and Niners Chemnitz in Germany in 2025-26, after Clemson and Cincinnati. Big 12 All-Defensive Team in 2024" },
  { name: "Konrad Wysocki", classOf: 2000, league: "Overseas", detail: "Princeton, then a pro in Germany and Poland from 2004 to 2019. Played 51 times for Germany, including the 2008 Olympics" },
  { name: "Thomas Roberts", classOf: 1989, league: "Overseas", detail: "Played in Europe after William and Mary, where he scored 1,765 points and was the CAA Rookie of the Year in 1990" },
  { name: "Steven Rush", classOf: 2003, league: "Overseas", detail: "North Carolina A&T, then Europe, per the school's list" },
  { name: "Aaron McMillan", classOf: 1997, league: "Overseas", detail: "Wake Forest, Old Dominion and Guilford, then Europe, per the school's list" },
];

// Bengals who went on to play in college, newest class first. Rows without a note rest on the school's own
// list, "Bengals in College and Beyond" (archive copy of June 26, 2022).
export const played = [
  { name: "Nik Graves", school: "Charlotte and Creighton", level: "NCAA Division I", note: "Senior guard at Creighton in 2025-26 after playing at Charlotte. Passed 1,000 college points on Dec. 2, 2025, per Creighton" },
  { name: "Aydin Wynn", classOf: 2026, school: "U.S. Coast Guard Academy", level: "NCAA Division III", note: "Named for U.S. Coast Guard Academy basketball in the school's own list" },
  { name: "James Stainback", classOf: 2025, school: "Sewanee", level: "NCAA Division III", note: "On Sewanee's 2025-26 roster as a freshman guard" },
  { name: "Trace Moffitt", classOf: 2025, school: "Union College (N.Y.)", level: "NCAA Division III", note: "On Union's 2025-26 roster as a first-year forward" },
  { name: "Cam Hayes", classOf: 2020, school: "NC State, LSU and East Carolina", level: "NCAA Division I", note: "142 college games from 2020-21 to 2024-25 at NC State, LSU and East Carolina, per ESPN" },
  { name: "Carson McCorkle", classOf: 2020, school: "Virginia and Wofford", level: "NCAA Division I", note: "Signed with Virginia out of Greensboro Day, later at Wofford. Scored 15 in the 2018 state final" },
  { name: "Austin Inge", classOf: 2019, school: "Navy", level: "NCAA Division I", note: "On Navy's 2021-22 roster" },
  { name: "Mike Fowler", classOf: 2019, school: "Queens University of Charlotte", level: "NCAA Division II" },
  { name: "Nicholas Evtimov", classOf: 2019, school: "Colgate", level: "NCAA Division I", note: "On Colgate's 2019-20 roster" },
  { name: "Noah Dunn", classOf: 2019, school: "Montreat", level: "NAIA" },
  { name: "Adam Calhoun", classOf: 2018, school: "Wittenberg", level: "NCAA Division III" },
  { name: "Alex Michael", classOf: 2018, school: "Wofford", level: "NCAA Division I", note: "On Wofford's 2018-19 roster" },
  { name: "Tripp Greene", classOf: 2018, school: "Roanoke", level: "NCAA Division III", note: "On Roanoke's 2018-19 roster" },
  { name: "Will Dillard", classOf: 2018, school: "Georgia Southern", level: "NCAA Division I", note: "On Georgia Southern's 2018-19 roster as a freshman guard" },
  { name: "JP Moorman", classOf: 2017, school: "Temple", level: "NCAA Division I", note: "Senior forward on Temple's 2020-21 roster. NCISAA All-State in 2017, HAECO Invitational MVP in 2015 and 2016" },
  { name: "Jordan Perkins", classOf: 2017, school: "NC Central and Longwood", level: "NCAA Division I", note: "NC Central, then a graduate season at Longwood in 2021-22" },
  { name: "Solomon Smith", classOf: 2017, school: "Queens University of Charlotte", level: "NCAA Division II" },
  { name: "Darius Moore", classOf: 2015, school: "Presbyterian", level: "NCAA Division I", note: "On Presbyterian's 2016-17 roster. Invitational MVP in 2013" },
  { name: "Marquelle McIntyre", classOf: 2015, school: "Akron", level: "NCAA Division I", note: "On Akron's 2016-17 roster" },
  { name: "Paul Sprick", classOf: 2015, school: "Centre", level: "NCAA Division III" },
  { name: "Peter Agba", classOf: 2015, school: "Akron", level: "NCAA Division I", note: "On Akron's 2015-16 roster. HAECO Invitational MVP in 2014" },
  { name: "Trevor Mayo", classOf: 2015, school: "Guilford", level: "NCAA Division III" },
  { name: "Bryan Rouse", classOf: 2014, school: "Wingate", level: "NCAA Division II" },
  { name: "Marshall Macheledt", classOf: 2014, school: "Duquesne", level: "NCAA Division I", note: "On Duquesne's 2014-15 roster" },
  { name: "Christian Hairston", classOf: 2013, school: "Elon", level: "NCAA Division I", note: "On Elon's 2014-15 roster" },
  { name: "Jonathan Terry", classOf: 2013, school: "Emory", level: "NCAA Division III" },
  { name: "Montrell Goldston", classOf: 2013, school: "Armstrong State", level: "NCAA Division II" },
  { name: "Reed Lucas", classOf: 2013, school: "Lenoir-Rhyne", level: "NCAA Division II" },
  { name: "Reggie Dillard", classOf: 2013, school: "Presbyterian", level: "NCAA Division I", note: "On Presbyterian's 2014-15 roster. Invitational MVP in 2012" },
  { name: "Jalen Ross", classOf: 2012, school: "Eastern Michigan and Hartford", level: "NCAA Division I", note: "Eastern Michigan, then Hartford. Invitational MVP in 2011" },
  { name: "Julian Sampah", classOf: 2012, school: "Catawba", level: "NCAA Division II" },
  { name: "Quayshad Williams", classOf: 2012, school: "Flagler", level: "NCAA Division II" },
  { name: "Luke Thomas", classOf: 2011, school: "Wells", level: "NCAA Division III" },
  { name: "Brandon Dorsett", classOf: 2010, school: "Grambling State", level: "NCAA Division I" },
  { name: "Domas Rinksalis", classOf: 2009, school: "Wofford", level: "NCAA Division I" },
  { name: "Javan Mitchell", classOf: 2009, school: "Louisiana-Lafayette and Southern", level: "NCAA Division I", note: "Center at Louisiana-Lafayette and Southern. Little Four MVP in 2007" },
  { name: "Jay Lewis", classOf: 2009, school: "NC State", level: "NCAA Division I", note: "Junior guard on NC State's 2011-12 roster. Little Four MVP in 2008" },
  { name: "Brandon Davis", classOf: 2007, school: "UNC Greensboro", level: "NCAA Division I" },
  { name: "Evans Boney", classOf: 2002, school: "MIT", level: "NCAA Division III" },
  { name: "Ross Perkins", classOf: 2002, school: "Duke", level: "NCAA Division I", note: "Junior guard on Duke's 2004-05 roster" },
  { name: "Brent Halsch", classOf: 2000, school: "High Point", level: "NCAA Division I", note: "Little Four MVP in 1998" },
  { name: "Ron Bradford", classOf: 2000, school: "Guilford", level: "NCAA Division III" },
  { name: "John Carter", classOf: 1998, school: "Guilford", level: "NCAA Division III" },
  { name: "Jonathan Peddrick", classOf: 1998, school: "Furman", level: "NCAA Division I" },
  { name: "DJ McDuffie", classOf: 1997, school: "East Tennessee State", level: "NCAA Division I" },
  { name: "Darius Coulibaly", classOf: 1997, school: "Vanderbilt", level: "NCAA Division I" },
  { name: "Edo Mlatac", classOf: 1997, school: "Mars Hill", level: "NCAA Division II" },
  { name: "Davor Krusevljanin", classOf: 1996, school: "Catawba", level: "NCAA Division II" },
  { name: "Gary Holbrook", classOf: 1995, school: "Greensboro College", level: "NCAA Division III" },
  { name: "Al Murphy", classOf: 1994, school: "Emory & Henry", level: "NCAA Division III" },
  { name: "Julian London", classOf: 1994, school: "The Citadel", level: "NCAA Division I", note: "Little Four MVP in 1993" },
  { name: "Kenny Miller", classOf: 1994, school: "UNC Greensboro", level: "NCAA Division I" },
  { name: "BJ Grinage", classOf: 1993, school: "VMI", level: "NCAA Division I" },
  { name: "Monty Bumper", classOf: 1990, school: "Western Carolina", level: "NCAA Division I" },
  { name: "Rodney Beasley", classOf: 1990, school: "North Carolina A&T", level: "NCAA Division I" },
  { name: "Charlie Britt", classOf: 1988, school: "Hampden-Sydney", level: "NCAA Division III" },
  { name: "David May", classOf: 1985, school: "North Carolina", level: "NCAA Division I" },
  { name: "Antoine Luther", classOf: 1981, school: "Roanoke", level: "NCAA Division III" },
];
export const playedNote = "From the school's own list of Bengals in college and beyond (archive copy of June 26, 2022) and the colleges' roster pages.";

// All time greats: the players a visitor expects to find. Honors as the school's pages and the tournament print them.
export const greats = [
  { name: "Wayne Robinson", classOf: 1976, pos: "Forward", honors: ["No. 30 retired, March 15, 1976"], note: "The first Bengal with a retired jersey. Led Virginia Tech in rebounding three straight years and is in the Virginia Tech Sports Hall of Fame" },
  { name: "Thomas Roberts", classOf: 1989, pos: "Forward", honors: ["No. 55 retired", "Conference Player of the Year 1987, 1988, 1989", "AP All-State, 1989", "USA Today All-America honorable mention, 1989", "Little Four MVP, 1987"], note: "A senior on the 1989 team that won the first state championship" },
  { name: "Justin Gainey", classOf: 1996, pos: "Guard", honors: ["No. 12 retired, Feb. 20, 1998", "NCISAA Player of the Year 1995, 1996", "PACIS Player of the Year 1995, 1996", "State champion 1995, 1996"], note: "Played at NC State from 1996 to 2000, and all 160 minutes of the 1997 ACC Tournament as a freshman. Head coach at NC State since the spring of 2026: the Wolfpack were 10-5 through December 29, 2026" },
  { name: "Konrad Wysocki", classOf: 2000, pos: "Forward", honors: [], note: "" },
  { name: "KJ Garland", classOf: 2003, pos: "", honors: ["Little Four MVP 2000, 2002"], note: "MVP of the December 2000 final, the night of Coach Johnson's 500th win" },
  { name: "JP Moorman", classOf: 2017, pos: "Forward", honors: ["NCISAA All-State, 2017", "HAECO Invitational MVP 2015, 2016", "State champion, 2017"], note: "Scored 15 in the 59-40 win over IMG Academy at DICK'S Nationals in 2017. Went on to Temple" },
  { name: "John Newman III", classOf: 2018, pos: "Guard", honors: ["NCISAA All-State 2017, 2018", "MVP of the 2018 state final", "HAECO Invitational MVP, 2017", "State champion 2017, 2018"], note: "Scored 24 in the 2018 state final" },
  { name: "Jaydon Young", classOf: 2023, pos: "Guard", honors: ["NCISAA All-State, 2023", "HAECO Invitational MVP 2021, 2022", "Team MVP, 2023", "State champion, 2023"], note: "Scored 23 in the 2023 state final, including the winning layup in the last minute. A senior at North Carolina in 2026-27" },
];

export const hall = [];
