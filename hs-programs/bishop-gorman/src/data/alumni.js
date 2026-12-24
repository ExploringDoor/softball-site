// ALUMNI: playing now, the pros, and the all time greats.
// Only players who graduated from Bishop Gorman are listed. College lines were checked
// against each college's roster and box score on the date shown. Sources: Sports-Reference
// college pages (each names the high school), Wikipedia, Basketball-Reference, the NIAA
// record book, the Las Vegas Sun and college bios (see research/REPORT.md).
// photo: a freely licensed picture from Wikimedia Commons, credited in photoCredits below,
// or, for players in college now, the headshot from that college's official roster page
// (collegeCredits below).

export const alumniAsOf = "2026-12-24";

export const college = [
  { name: "Darrion Williams", classOf: 2022, photo: "/photos/alumni/williams-d.jpg", school: "Texas Tech", level: "NCAA Division I", pos: "F", year: "Fifth year", line: "11 points, 4 rebounds, 1 assist vs Duke", lineDate: "2026-12-21", season: "8.3 points, 5.0 rebounds per game", url: "https://texastech.com/sports/mens-basketball/roster" },
  { name: "Nick Jefferson", classOf: 2025, photo: "/photos/alumni/jefferson.jpg", school: "Hofstra", level: "NCAA Division I", pos: "G", year: "So.", line: "7 points, 5 assists, 2 rebounds vs Bucknell", lineDate: "2026-12-21", season: "", url: "https://gohofstra.com/sports/mens-basketball/roster/nick-jefferson/17141" },
  { name: "Ryan Abelman", classOf: 2022, school: "Northern Arizona", level: "NCAA Division I", pos: "G", year: "R-Sr.", line: "12 points, 4 rebounds at Iowa State", lineDate: "2026-12-21", season: "", url: "https://nauathletics.com/sports/mens-basketball/roster" },
  { name: "Will McClendon", classOf: 2021, photo: "/photos/alumni/mcclendon.jpg", school: "Pepperdine", level: "NCAA Division I", pos: "G", year: "Gr.", line: "3 points, 5 rebounds, 4 assists vs Quinnipiac", lineDate: "2026-12-21", season: "", url: "https://pepperdinewaves.com/sports/mens-basketball/roster" },
  { name: "Noah Taitz", classOf: 2020, school: "Lindenwood", level: "NCAA Division I", pos: "G", year: "Fifth year", line: "5 points, 1 rebound, 1 assist vs Mission University", lineDate: "2026-12-08", season: "", url: "https://lindenwoodlions.com/sports/mens-basketball/roster" },
  { name: "Ryder Elisaldez", classOf: 2024, school: "Biola", level: "NCAA Division II", pos: "G", year: "Jr.", line: "6 points, 4 assists, 2 rebounds vs Alaska Fairbanks", lineDate: "2026-12-19", season: "", url: "https://athletics.biola.edu/sports/mens-basketball/roster" },
  { name: "James Freeman", classOf: 2022, school: "Concordia Irvine", level: "NCAA Division II", pos: "G/F", year: "Sr.", line: "4 points, 2 rebounds, 1 assist at Vanguard", lineDate: "2026-12-19", season: "", url: "https://cuigoldeneagles.com/sports/mens-basketball/roster" },
];

export const pros = [
  { name: "Zach Collins", classOf: 2016, league: "NBA", photo: "/photos/alumni/collins.jpg", detail: "The No. 10 pick in the 2017 NBA draft after one season at Gonzaga. Portland Trail Blazers, San Antonio Spurs and, since 2025, the Chicago Bulls." },
  { name: "Shabazz Muhammad", classOf: 2012, league: "NBA", photo: "/photos/alumni/muhammad.jpg", detail: "The No. 14 pick in the 2013 NBA draft after one season at UCLA. Played 278 NBA games for Minnesota and Milwaukee, then seasons overseas." },
  { name: "C.J. Watson", classOf: 2002, league: "NBA", photo: "/photos/alumni/watson.jpg", detail: "Four years at Tennessee, then 600 NBA games in 10 seasons with Golden State, Chicago, Brooklyn, Indiana and Orlando." },
  { name: "Stephen Zimmerman", classOf: 2015, league: "NBA", photo: "/photos/alumni/zimmerman.jpg", detail: "The No. 41 pick in the 2016 NBA draft after one season at UNLV. Orlando Magic, then the G League and clubs in Europe, Australia and Asia." },
  { name: "Matt Othick", classOf: 1988, league: "NBA", detail: "Four years at Arizona, then the San Antonio Spurs in 1992-93." },
  { name: "Chase Jeter", classOf: 2015, league: "G League and overseas", photo: "/photos/alumni/jeter.jpg", detail: "Duke and Arizona, then pro seasons in Austria, the Czech Republic, the NBA G League and New Zealand." },
  { name: "Chuck O'Bannon Jr.", classOf: 2017, league: "Overseas", photo: "/photos/alumni/obannon.jpg", detail: "USC and TCU, then pro seasons in Slovakia and Hungary." },
  { name: "Rosco Allen", classOf: 2012, league: "Overseas", photo: "/photos/alumni/allen.jpg", detail: "Four years at Stanford, then pro seasons in Spain, Japan and Taiwan." },
  { name: "Ben Carter", classOf: 2012, league: "Overseas", detail: "Oregon, UNLV and Michigan State, then pro seasons in Israel, with Maccabi Tel Aviv since 2023." },
  { name: "Johnathan Loyd", classOf: 2010, league: "Overseas", photo: "/photos/alumni/loyd.jpg", detail: "Four years of basketball and a season of football at Oregon, then pro seasons in Germany and Canada." },
  { name: "Demetris Morant", classOf: 2012, league: "Overseas", photo: "/photos/alumni/morant.jpg", detail: "UNLV and Florida Gulf Coast, then pro seasons in Greece, Germany, Hungary, Kosovo and Romania." },
  { name: "Jonathan Tavernari", classOf: 2006, league: "Overseas", photo: "/photos/alumni/tavernari.jpg", detail: "Four years at BYU, then nine pro seasons in Brazil and Italy." },
];

export const greats = [
  { name: "Shabazz Muhammad", classOf: 2012, pos: "Wing", photo: "/photos/alumni/muhammad.jpg", honors: ["Naismith High School Player of the Year, 2012", "McDonald's All American and game MVP, 2012", "Gatorade Nevada Player of the Year, 2011 and 2012", "State champion, 2009, 2010 and 2012", "2,348 career points"], note: "A four year varsity player who averaged 29.4 points as a senior and finished as the leading scorer on Gorman's line of the NIAA record book." },
  { name: "Zach Collins", classOf: 2016, pos: "Center", photo: "/photos/alumni/collins.jpg", honors: ["McDonald's All American, 2016", "Four state championships, 2013 to 2016", "Nevada record 198 blocks in 2015-16", "435 rebounds in 2015-16", "No. 10 pick, 2017 NBA draft"], note: "Came off the bench for three title teams behind two other McDonald's All Americans, then had one of the great seasons in Nevada history as a senior, including 12 blocks in a playoff game." },
  { name: "Stephen Zimmerman", classOf: 2015, pos: "Center", photo: "/photos/alumni/zimmerman.jpg", honors: ["McDonald's All American, 2015", "Four state championships, 2012 to 2015", "Nevada record 350 career blocks", "1,097 career rebounds", "114 career wins"], note: "Four years, four state titles. No one in Nevada has blocked more shots." },
  { name: "C.J. Watson", classOf: 2002, pos: "Guard", photo: "/photos/alumni/watson.jpg", honors: ["Gatorade Nevada Player of the Year, 2001 and 2002", "State champion, 2002", "19 free throws in the 2002 state final, the tournament record", "600 NBA games"], note: "Led Grant Rice's first team to the 2002 title and went on to a 10 year NBA career." },
  { name: "Chase Jeter", classOf: 2015, pos: "Forward", photo: "/photos/alumni/jeter.jpg", honors: ["McDonald's All American, 2015", "Gatorade Nevada Player of the Year, 2015", "914 career rebounds", "State champion, 2013 to 2015"], note: "Averaged 14.7 points and 10.6 rebounds as a junior on a 30-3 state champion, then signed with Duke." },
  { name: "Chuck O'Bannon Jr.", classOf: 2017, pos: "Wing", photo: "/photos/alumni/obannon.jpg", honors: ["McDonald's All American, 2017", "36 points in the 2017 state final", "21 points a game as a senior"], note: "The fifth McDonald's All American in program history closed his career with 36 in a title game." },
  { name: "Noah Robotham", classOf: 2014, pos: "Guard", honors: ["Gatorade Nevada Player of the Year, 2014", "708 career assists, the record for Nevada's top classes", "State champion, 2012, 2013 and 2014"], note: "A four year varsity point guard who averaged 16 points, 7.1 assists and 3.1 steals as a senior before playing at Akron and UNLV." },
  { name: "Johnathan Loyd", classOf: 2010, pos: "Guard", photo: "/photos/alumni/loyd.jpg", honors: ["Gatorade Nevada Player of the Year, 2010", "103 wins in four varsity seasons", "State champion, 2009 and 2010", "247 assists in 2009-10"], note: "Made the free throw with 1.8 seconds left that won the 2009 state final, then ran a 30-2 team to a repeat." },
  { name: "Matt Othick", classOf: 1988, pos: "Guard", honors: ["Nevada state player of the year, 1987 and 1988"], note: "A two time state player of the year who started at Arizona and reached the NBA with San Antonio." },
  { name: "Jamal Bey", classOf: 2018, pos: "Guard", honors: ["Gatorade Nevada Player of the Year, 2018", "State champion, 2018"], note: "Averaged 22 points and eight rebounds for a 29-4 team that won a seventh straight title, then played five seasons at Washington." },
  { name: "Darrion Williams", classOf: 2022, pos: "Forward", photo: "/photos/alumni/williams-d.jpg", honors: ["Gatorade Nevada Player of the Year, 2022"], note: "The state's player of the year on a 30-1 team. Now in his fifth college season, at Texas Tech." },
  { name: "Marcus Lawrence", classOf: 2006, pos: "Guard", honors: ["Gatorade Nevada Player of the Year, 2006", "229 assists in 2004-05", "State champion, 2005"], note: "Point guard of the 2005 champions who went on to UNLV and Idaho." },
  { name: "Rosco Allen", classOf: 2012, pos: "Forward", photo: "/photos/alumni/allen.jpg", honors: ["Three state championships", "14.1 points, 7.0 rebounds and 4.2 assists a game as a senior"], note: "Came to the United States from Hungary at 12, became a top 100 recruit at Gorman and played four years at Stanford." },
  { name: "Nick Jefferson", classOf: 2025, pos: "Guard", photo: "/photos/alumni/jefferson.jpg", honors: ["MaxPreps Nevada Player of the Year, 2025", "State champion, 2024 and 2025", "18.0 points and 8.0 assists a game as a senior"], note: "The point guard of back to back 5A champions. Now at Hofstra." },
  { name: "Kashif Watson", pos: "Guard", honors: ["State champion, 2005", "21 points a game in 2004-05, 26 in the playoffs"], note: "Carried the 2005 team through the playoffs to Rice's second title." },
  { name: "Mike Hastings", pos: "", honors: ["40 points in a 1963 state tournament game"], note: "His 40 point night for the 1963 champions is still on the NIAA state tournament scoring list." },
];

// Every other graduate a source confirms played NCAA Division I basketball.
export const d1 = [
  { name: "Darrion Williams", classOf: 2022, colleges: "Nevada, Texas Tech, NC State, Texas Tech" },
  { name: "Nick Jefferson", classOf: 2025, colleges: "Salt Lake CC, Hofstra" },
  { name: "Christopher Baudreau", classOf: 2025, colleges: "Nevada" },
  { name: "Keenan Bey", classOf: 2023, colleges: "UMass Lowell" },
  { name: "Ryan Abelman", classOf: 2022, colleges: "Northern Arizona" },
  { name: "Jackson Francois", classOf: 2022, colleges: "Missouri, Arizona" },
  { name: "Will McClendon", classOf: 2021, colleges: "UCLA, San Jose State, North Texas, Pepperdine" },
  { name: "Noah Taitz", classOf: 2020, colleges: "Stanford, Loyola Marymount, Utah Valley, Lindenwood" },
  { name: "Mwani Wilkinson", classOf: 2020, colleges: "LSU, Little Rock" },
  { name: "Braden Lamar", classOf: 2020, colleges: "Western Illinois" },
  { name: "Jamal Bey", classOf: 2018, colleges: "Washington" },
  { name: "Chuck O'Bannon Jr.", classOf: 2017, colleges: "USC, TCU" },
  { name: "Christian Popoola", classOf: 2017, colleges: "Utah" },
  { name: "Dominic Proctor", classOf: 2017, colleges: "Miami (Fla.)" },
  { name: "Zach Collins", classOf: 2016, colleges: "Gonzaga" },
  { name: "Byron Frohnen", classOf: 2016, colleges: "UTSA" },
  { name: "Travis Rice", classOf: 2016, colleges: "Northern Arizona, Washington" },
  { name: "Stephen Zimmerman", classOf: 2015, colleges: "UNLV" },
  { name: "Chase Jeter", classOf: 2015, colleges: "Duke, Arizona" },
  { name: "Nick Blair", classOf: 2015, colleges: "Idaho, UNLV" },
  { name: "Noah Robotham", classOf: 2014, colleges: "Akron, UNLV" },
  { name: "Obim Okeke", classOf: 2014, colleges: "Baylor" },
  { name: "Rashad Muhammad", classOf: 2013, colleges: "San Jose State" },
  { name: "Trey Kennedy", classOf: 2013, colleges: "Southern Utah" },
  { name: "Shabazz Muhammad", classOf: 2012, colleges: "UCLA" },
  { name: "Rosco Allen", classOf: 2012, colleges: "Stanford" },
  { name: "Ben Carter", classOf: 2012, colleges: "Oregon, UNLV, Michigan State" },
  { name: "Demetris Morant", classOf: 2012, colleges: "UNLV, Florida Gulf Coast" },
  { name: "Johnathan Loyd", classOf: 2010, colleges: "Oregon" },
  { name: "Anson Winder", classOf: 2010, colleges: "BYU" },
  { name: "Marcus Lawrence", classOf: 2006, colleges: "UNLV, Idaho" },
  { name: "Jonathan Tavernari", classOf: 2006, colleges: "BYU" },
  { name: "C.J. Watson", classOf: 2002, colleges: "Tennessee" },
  { name: "Matt Othick", classOf: 1988, colleges: "Arizona" },
  { name: "Danny Tarkanian", classOf: null, colleges: "UNLV" },
];

// The school held its first Hall of Fame induction in May 2026 but has not published the list.
export const hall = [];

// Filled in by the photo pass: one entry per Wikimedia Commons photo used.
//   { who, author, license, licenseUrl, page }
export const photoCredits = [
  {"who": "Shabazz Muhammad", "author": "TonyTheTiger", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:20140101_Shabazz_Muhammad_(2).JPG"},
  {"who": "Zach Collins", "author": "Frenchieinportland", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Zach_Collins_crop.jpg"},
  {"who": "C.J. Watson", "author": "Keith Allison", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:C.J._Watson_Bulls.jpg"},
  {"who": "Chase Jeter", "author": "TonyTheTiger", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:20150329_MCDAAG_closed_practice_Chase_Jeter_(1).JPG"},
  {"who": "Chuck O'Bannon Jr.", "author": "AlexanderJonesi", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Charles_O_Bannon_Jr_(cropped).jpg"},
  {"who": "Johnathan Loyd", "author": "U.S. Army Garrison Humphreys", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:John_Loyd_(11167678315)_(cropped).jpg"},
  {"who": "Demetris Morant", "author": "SneakinDeacon", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Demetris_Morant.jpg"},
  {"who": "Stephen Zimmerman", "author": "TonyTheTiger", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:20150329_MCDAAG_closed_practice_Stephen_Zimmerman_(1).JPG"},
  {"who": "Jonathan Tavernari", "author": "Niccolò Caranti", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Jonathan_Tavernari_-_Scafati_Basket_-_2013.JPG"},
  {"who": "Rosco Allen", "author": "Sakuragijr", "license": "CC0 (public domain dedication)", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:%E3%83%AD%E3%82%B9%E3%82%B3%E3%83%BB%E3%82%A2%E3%83%AC%E3%83%B3%E3%81%AE%E7%94%BB%E5%83%8F.jpg"},
];

// Headshots of players in college now come from each college's official roster page.
export const collegeCredits = [
  { who: "Darrion Williams", from: "Texas Tech Athletics roster", page: "https://texastech.com/sports/mens-basketball/roster" },
  { who: "Will McClendon", from: "Pepperdine Athletics roster", page: "https://pepperdinewaves.com/sports/mens-basketball/roster" },
  { who: "Nick Jefferson", from: "Bishop Gorman team Instagram, October 2024, his senior year", page: "https://www.instagram.com/gormanhoops/" },
];
