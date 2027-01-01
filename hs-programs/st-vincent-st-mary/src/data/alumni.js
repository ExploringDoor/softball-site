// ALUMNI: playing now, the pros, the all time greats and the school's Athletic Hall of Fame.
// Every line is from research/data.json (checked Dec 25, 2026). The latest game lines of the three college
// players and of LeBron James were read again on Jan 1, 2027 on each team's own box score or game log. The school writes its graduates as
// VM03 or V70: tag carries that where the school letters are known.
// LeBron James: text, records and the banner only. No picture of him anywhere on this site.

const CC = { "BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/", "BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/", "BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/" };
const W = "https://commons.wikimedia.org/wiki/File:";
export const portraits = {
  "Malaki Branham": { src: "/photos/alumni/malaki-branham.jpg", pos: "45% 12%", from: "commons", author: "All-Pro Reels", license: "CC BY-SA 4.0", licenseUrl: CC["BY-SA 4.0"], url: W + "Malaki_Branham_2025_Washington_Wizards_Media_Day.jpg" },
  "Jayvon Graves": { src: "/photos/alumni/jayvon-graves.jpg", pos: "60% 8%", from: "commons", author: "Cay North", license: "CC BY-SA 2.0", licenseUrl: CC["BY-SA 2.0"], url: W + "Jayvon_Graves.jpg" },
  "Jalen Hudson": { src: "/photos/alumni/jalen-hudson.jpg", pos: "30% 10%", from: "commons", author: "SneakinDeacon", license: "CC BY-SA 2.0", licenseUrl: CC["BY-SA 2.0"], url: W + "Jalen_Hudson_%28cropped%29.jpg" },
  "V.J. King": { src: "/photos/alumni/vj-king-face.jpg", pos: "50% 40%", from: "commons", author: "TonyTheTiger", license: "CC BY-SA 4.0", licenseUrl: CC["BY-SA 4.0"], url: W + "20160330_MCDAAG_V._J._King_draws_the_defense.jpg" },
  "JaKarr Sampson": { src: "/photos/alumni/jakarr-sampson.jpg", pos: "50% 25%", from: "commons", author: "TastyPoutine", license: "CC BY-SA 3.0", licenseUrl: CC["BY-SA 3.0"], url: W + "JaKarr_Sampson.jpg" },
  "Maverick Carter": { src: "/photos/alumni/maverick-carter.jpg", pos: "50% 15%", from: "commons", author: "Government of California", license: "Public domain", url: W + "Maverick_Carter_on_The_Shop_-_2019.jpg" },
};

// The date the lines below were last read on each college's or league's own page.
export const alumniAsOf = "2027-01-01";

export const college = [
  { name: "Kevin Hamilton", classOf: 2023, tag: "VM23", school: "Mount Union", level: "NCAA Division III", pos: "G", year: "Sr.", line: "17 points, 3 assists, 3 steals, 36 minutes at Wooster", lineDate: "2026-12-30", season: "12.8 points a game in 12 games", url: "https://athletics.mountunion.edu/sports/mens-basketball/stats/2026-27/wooster/boxscore/12348" },
  { name: "Lance Hayes", classOf: 2023, tag: "VM23", school: "Southern Indiana", level: "NCAA Division I", pos: "", year: "Sr.", line: "1 point, 2 assists, 10 minutes vs Brescia", lineDate: "2026-12-28", season: "3.5 points a game in 13 games", url: "https://usiscreamingeagles.com/sports/mens-basketball/stats/2026-2027/brescia-university-ky-/boxscore/15426" },
  { name: "DeCarlo Prince", classOf: 2026, tag: "VM26", school: "Walsh University", level: "NCAA Division II", pos: "", year: "Fr.", line: "2 points, 1 rebound, 2 minutes vs Great Lakes Christian", lineDate: "2026-12-28", season: "3.4 points a game in 8 games", url: "https://athletics.walsh.edu/sports/mens-basketball/stats/2026-27/great-lakes-christian-college/boxscore/8281" },
];

export const pros = [
  { name: "LeBron James", classOf: 2003, tag: "VM03", league: "NBA", team: "Philadelphia 76ers", detail: "The first pick of the 2003 NBA draft. Four NBA titles, four MVP awards and the NBA's career scoring leader", line: "16 points, 10 rebounds, 11 assists at Sacramento", lineDate: "2026-12-29", url: "https://www.espn.com/nba/player/gamelog/_/id/1966" },
  { name: "Malaki Branham", classOf: 2021, tag: "VM21", league: "NBA", detail: "One season at Ohio State, then the 20th pick of the 2022 NBA draft. San Antonio Spurs and Washington Wizards" },
  { name: "Jayvon Graves", classOf: 2017, tag: "VM17", league: "Overseas", team: "Libertas Livorno, Italy", detail: "Buffalo. Polish league champion in 2026 with Legia Warsaw. 14.6 points a game in 17 games this season as of December 25, 2026" },
  { name: "V.J. King", league: "Overseas", team: "Maccabi Rishon LeZion, Israel", detail: "Played at STVM from 2012 to 2014, first team All-Ohio as a sophomore. Louisville" },
  { name: "JaKarr Sampson", league: "NBA and overseas", team: "Beijing Ducks, China", detail: "2009 state champion as a sophomore. St. John's. NBA seasons with the 76ers, Nuggets, Kings and Pacers" },
  { name: "Jalen Hudson", classOf: 2014, tag: "VM14", league: "Overseas", detail: "Virginia Tech and Florida. Played for Converge in the Philippines in 2026" },
  { name: "Dru Joyce III", classOf: 2003, tag: "VM03", league: "Overseas", detail: "Akron. A pro in Europe from 2007 to 2019. Head coach at Duquesne" },
  { name: "Romeo Travis", classOf: 2003, tag: "VM03", league: "Overseas", detail: "Akron, Mid-American Conference Player of the Year in 2007. A pro overseas from 2007 to 2021" },
  { name: "Jerome Lane", classOf: 1985, tag: "VM85", league: "NBA", detail: "Pittsburgh, the national rebounding leader in 1987 and the 23rd pick of the 1988 NBA draft. Nuggets, Pacers, Bucks and Cavaliers" },
  { name: "Donatas Zavackas", classOf: 1999, tag: "VM99", league: "Overseas", detail: "District champion with STVM in 1999. Pittsburgh, then a pro in Europe" },
  { name: "Chuck Chuckovits", league: "NBL", detail: "St. Vincent High School. College All-American at Toledo and the National Basketball League scoring leader in 1941-42" },
  { name: "Parris Campbell", classOf: 2014, tag: "VM14", league: "NFL", detail: "On the 2013 and 2014 state tournament basketball teams. Ohio State football, then an NFL wide receiver" },
  { name: "Doran Grant", classOf: 2011, tag: "VM11", league: "NFL", detail: "On the roster of the 2011 state champions. Ohio State football, then an NFL cornerback" },
  { name: "Frank Stams Jr.", classOf: 1984, tag: "VM84", league: "NFL", detail: "On the 1983 and 1984 state tournament basketball teams. Notre Dame football, then an NFL linebacker" },
  { name: "Niko Lalos", classOf: 2016, tag: "VM16", league: "NFL", detail: "Started in the 2016 state final. Dartmouth football, then the NFL" },
  { name: "Jibri Blount", classOf: 2015, tag: "VM15", league: "NFL", detail: "All-Ohio honorable mention in basketball in 2015. College basketball at Cleveland State and North Carolina Central, then an NFL tight end" },
];

export const greats = [
  { name: "LeBron James", classOf: 2003, tag: "VM03", honors: ["Ohio Mr. Basketball, 2001, 2002 and 2003", "State champion, 2000, 2001 and 2003", "2,646 points, the school record", "No. 23 retired, February 24, 2003"],
    note: "Three state titles and the 2003 national title in four seasons. His 206 points in the state tournament are the Ohio record, and the arena carries his name." },
  { name: "Jerome Lane", classOf: 1985, tag: "VM85", honors: ["State champion, 1984", "First team All-Ohio and McDonald's All-American, 1985", "1,553 points", "No. 30 retired"],
    note: "His 20 rebounds against Wheelersburg in 1984 are still the record for a Division II state final." },
  { name: "Curtis Wilson", classOf: 1983, tag: "VM83", honors: ["First team All-Ohio, Class AA, 1983", "1,565 points, second on the school list", "No. 10 retired"],
    note: "Led the merged school to its first regional title and first state semifinal in 1983, then played at Ohio State." },
  { name: "Malaki Branham", classOf: 2021, tag: "VM21", honors: ["Ohio Mr. Basketball, 2021", "Division II Player of the Year, 2021", "State champion, 2018 and 2021", "1,501 points"],
    note: "Scored 37 in the 2021 state final, 24 of them after halftime." },
  { name: "Jayvon Graves", classOf: 2017, tag: "VM17", honors: ["Division II co-Player of the Year, 2017", "State champion, 2017", "1,488 points"],
    note: "Won the 2017 state semifinal with a steal and the last shot, then had 25 points, 7 steals and 6 rebounds in the final." },
  { name: "Dru Joyce III", classOf: 2003, tag: "VM03", honors: ["State champion, 2000, 2001 and 2003", "204 three pointers, the school career record"],
    note: "As a freshman he came off the bench in the 2000 state final and made all seven threes he took." },
  { name: "Romeo Travis", classOf: 2003, tag: "VM03", honors: ["State champion, 2001 and 2003", "1,038 points"],
    note: "18 points and 15 rebounds in the 2002 state semifinal." },
  { name: "Maverick Carter", classOf: 2000, tag: "VM00", honors: ["Division III Player of the Year, 2000", "State champion, 2000", "1,038 points"],
    note: "Scored 26 in the 2000 state semifinal, then played at Western Michigan." },
  { name: "Sian Cotton", classOf: 2003, tag: "VM03", honors: ["State champion, 2001 and 2003"], note: "One of the five friends in the film More than a Game." },
  { name: "Willie McGee", classOf: 2003, tag: "VM03", honors: ["State champion, 2001 and 2003"], note: "One of the five friends in the film More than a Game." },
  { name: "Joe Burdon", honors: ["1,317 points in 66 games, 1993 to 1996", "71 threes in 21 games in 1994-95, the school season record", "42 points in a game, 1994-95"], note: "" },
  { name: "Marcus Johnson", honors: ["First team All-Ohio, Division II, 2006", "1,453 points in 101 games"], note: "Averaged 22.9 points in 2004-05." },
  { name: "Henry Baddley", classOf: 2016, tag: "VM16", honors: ["Division II co-Player of the Year, 2016", "1,256 points"], note: "27 points in the 2016 state semifinal." },
  { name: "Sencire Harris", classOf: 2022, tag: "VM22", honors: ["Division II co-Player of the Year, 2022", "State champion, 2021 and 2022"], note: "17 points and 7 assists in the 2022 state final. College seasons at Illinois, West Virginia and Cincinnati." },
  { name: "Ramar Pryor", classOf: 2022, tag: "VM22", honors: ["First team All-Ohio, Division II, 2022", "State champion, 2021 and 2022"], note: "Cleveland State from 2022 to 2024, then 16.7 points a game for Central State in 2025-26." },
  { name: "Daylen Harrison", honors: ["Second team All-Ohio, Division II, 2009", "State champion, 2009"], note: "Scored 21 in the 2009 state final and played all 32 minutes." },
  { name: "Lorenzo Cugini", honors: ["State champion, 2009 and 2011", "1,133 points in 97 games"], note: "15 points and 10 rebounds in the 2011 state final." },
  { name: "Steve Stanford", honors: ["1,108 points in 59 games", "21.2 points a game in 1972-73, the first season of the merged school"], note: "" },
  { name: "Tony Laterza", classOf: 1946, tag: "V46", honors: ["All-Ohio, 1946"], note: "A St. Vincent guard who later was the head coach at Akron from 1960 to 1968." },
];

// The basketball names in the school's Athletic Hall of Fame, with the year of induction.
export const hall = [
  { name: "Edward Wentz", role: "Head coach, St. Vincent", inducted: 1974 },
  { name: "Jim Firth", role: "", inducted: 1977 },
  { name: "Frank Stams Jr.", role: "VM84", inducted: 1994 },
  { name: "Curtis Wilson", role: "VM83", inducted: 2000 },
  { name: "Jerome Lane", role: "VM85", inducted: 2002 },
  { name: "Chris Campbell", role: "1,230 points, 1988 to 1992", inducted: 2002 },
  { name: "Ed Taggart", role: "", inducted: 2004 },
  { name: "Maverick Carter", role: "VM00", inducted: 2006 },
  { name: "LeBron James", role: "VM03", inducted: 2011 },
  { name: "Sian Cotton", role: "VM03", inducted: 2011 },
  { name: "Dru Joyce III", role: "VM03", inducted: 2011 },
  { name: "Willie McGee", role: "VM03", inducted: 2011 },
  { name: "Romeo Travis", role: "VM03", inducted: 2011 },
  { name: "Corey Jones", role: "Third team All-Ohio, 2004", inducted: 2012 },
  { name: "Marcus Johnson", role: "First team All-Ohio, 2006", inducted: 2014 },
  { name: "Doran Grant", role: "VM11", inducted: 2016 },
  { name: "Brandon Weems", role: "VM04. State champion, 2003", inducted: 2018 },
  { name: "Dru Joyce", role: "Head coach since 2001-02", inducted: 2018 },
  { name: "Parris Campbell", role: "VM14", inducted: 2019 },
  { name: "Joe Suboticki", role: "Head coach, state champions 1984", inducted: 2021 },
  { name: "Jayvon Graves", role: "VM17", inducted: 2022 },
  { name: "Fred Rollin", role: "All-Ohio special mention, 1985", inducted: 2025 },
];
