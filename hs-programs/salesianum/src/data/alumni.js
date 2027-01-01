// ALUMNI. From research/REPORT.md section 8. College lines were read on December 25, 2026 and carry
// their own dates. Donte DiVincenzo's line was read again on January 1, 2027 (REPORT.md section 22).

export const portraits = {
  "Donte DiVincenzo": { src: "/photos/alumni/donte-divincenzo.jpg", pos: "50% 12%", from: "commons", author: "TonyTheTiger", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:20170213_Villanova-Depaul_Donte_DiVincenzo_watches_free_throw.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  "Kareem Thomas": { src: "/photos/alumni/kareem-thomas.jpg", pos: "50% 20%", from: "college", url: "https://shupirates.com/sports/mens-basketball/roster/kareem-thomas/8011" },
  "Justin Hinds": { src: "/photos/alumni/justin-hinds.jpg", pos: "50% 15%", from: "college", url: "https://goairforcefalcons.com/sports/mens-basketball/roster/justin-hinds/27551" },
  "Brandon Baffone Jr.": { src: "/photos/alumni/brandon-baffone-jr.jpg", pos: "50% 15%", from: "college", url: "https://bluehens.com/sports/mens-basketball/roster/brandon-baffone/30939" },
  "Taylor Trevisan": { src: "/photos/coach/taylor-trevisan.jpg", pos: "50% 20%", from: "college", url: "https://griffinathletics.com/sports/mens-basketball/roster/taylor-trevisan/1515" },
};

export const alumniAsOf = "2026-12-25";
// What the pages print under the lines. DiVincenzo's December 25 line (13 points in 24 minutes, 3 assists,
// a 114-107 loss to Oklahoma City) was confirmed on January 1, 2027 against the AP game story and a box score.
export const alumniNote = "College lines read December 25, 2026. Donte DiVincenzo's line read January 1, 2027.";

// Playing in college in 2026-27: each one found on his team's own 2026-27 page.
export const college = [
  { name: "Kareem Thomas", classOf: 2024, school: "Seton Hall", level: "NCAA Division I", pos: "G", year: "Jr.", line: "10 points, 6 rebounds vs UNC Greensboro", lineDate: "2026-12-15", season: "3.1 points a game in 13 games. Transferred from Dartmouth", url: "https://shupirates.com/sports/mens-basketball/roster/kareem-thomas/8011" },
  { name: "Justin Hinds", classOf: 2024, school: "Air Force", level: "NCAA Division I", pos: "G", year: "So.", line: "8 points, 6 rebounds vs Navy", lineDate: "2026-12-06", season: "3.7 points, 2.5 rebounds a game in 13 games", url: "https://goairforcefalcons.com/sports/mens-basketball/roster/justin-hinds/27551" },
  { name: "Brandon Baffone Jr.", classOf: 2023, school: "Delaware", level: "NCAA Division I", pos: "G", year: "Sr.", line: "", lineDate: "", season: "3 games through December 5", url: "https://bluehens.com/sports/mens-basketball/roster/brandon-baffone/30939" },
  { name: "Justin Molen", classOf: 2022, school: "WPI", level: "NCAA Division III", pos: "F", year: "Sr.", line: "14 rebounds at Lasell", lineDate: "2026-12-16", season: "11.8 points, 7.4 rebounds, 4.4 assists a game in 8 games", url: "https://athletics.wpi.edu/sports/mens-basketball/roster/justin-molen/12096" },
  { name: "Mark Brown", classOf: 2026, school: "Gettysburg", level: "NCAA Division III", pos: "F", year: "Fr.", line: "", lineDate: "", season: "2.1 points a game in 8 games", url: "https://gettysburgsports.com/sports/mens-basketball/roster" },
  { name: "Kevin Coleman Jr.", classOf: 2026, school: "Montclair State", level: "NCAA Division III", pos: "G", year: "Fr.", line: "", lineDate: "", season: "2.0 points a game in 3 games", url: "https://montclairathletics.com/sports/mens-basketball/roster" },
  { name: "Dominic Downs", classOf: 2026, school: "McDaniel", level: "NCAA Division III", pos: "G/F", year: "Fr.", line: "", lineDate: "", season: "3.9 points a game in 8 games, 2 starts", url: "https://mcdanielathletics.com/sports/mens-basketball/roster" },
  { name: "Latrell Wright", classOf: 2026, school: "Harcum", level: "Junior college", pos: "G", year: "Fr.", line: "", lineDate: "", season: "", url: "" },
];

export const pros = [
  { name: "Donte DiVincenzo", classOf: 2015, league: "NBA", team: "Minnesota Timberwolves", detail: "No. 17 pick in the 2018 draft. NBA champion with Milwaukee in 2021. Also Sacramento, Golden State and New York, where his 283 threes set the Knicks season record. Through 2025-26: 498 games, 5,469 points, 761 threes", line: "13 points, 3 assists against Oklahoma City", lineDate: "2026-12-25", url: "https://www.basketball-reference.com/players/d/divindo01.html" },
  { name: "Rex Gardecki", classOf: 1938, league: "Pro, 1940s", detail: "Dayton Acme Aviators, runners up at the 1945 World Professional Basketball Tournament. Played at Pennsylvania Military College" },
  { name: "Fran Walsh", classOf: 1928, league: "Eastern League, 1929", detail: "Played for Wilmington in the Eastern League after La Salle and Alabama" },
];

export const greats = [
  { name: "Donte DiVincenzo", classOf: 2015, pos: "Guard", honors: ["State player of the year, 2015", "Delaware player of the decade, 2010s", "State champion, 2014 and 2015", "1,335 points", "No. 5 retired, 2022"], note: "Two NCAA titles at Villanova, in 2016 and 2018, with 31 points and the Most Outstanding Player award in the 2018 title game." },
  { name: "Brian O'Neill", classOf: 2014, pos: "", honors: ["State player of the year, 2014", "State champion, 2014", "All decade second team, 2010s"], note: "32 points against St. Elizabeth and 18 rebounds against Sanford in the title season. Went on to football at Pittsburgh and is a two time Pro Bowl tackle for the Minnesota Vikings." },
  { name: "Justin Molen", classOf: 2022, pos: "Forward", honors: ["State player of the year, 2022", "Gatorade Delaware player of the year, 2022"], note: "At WPI: NEWMAC player of the year in 2025-26 and a D3hoops.com preseason third team All-American in 2026." },
  { name: "Isaiah Hynson", classOf: 2024, pos: "", honors: ["All-State second team, 2022, 2023 and 2024", "State champion, 2023"], note: "Scored 20 in the 2023 state final, two days after his basket with 4.2 seconds left won the semifinal." },
  { name: "Kareem Thomas", classOf: 2024, pos: "Guard", honors: ["All-State first team, 2024", "State champion, 2023"], note: "24 points in the 2024 state semifinal. Dartmouth, then Seton Hall." },
  { name: "Dan Stroud", pos: "", honors: ["School scoring leader, 1,363 points"], note: "Played for Gwynedd Mercy from 2000 to 2003 and was on the bench for the 2023 state title." },
  { name: "Mike Thomas", classOf: 1974, pos: "Forward", honors: ["1,362 points", "All-State twice", "Delaware Basketball Hall of Fame"], note: "99 games and 1,029 points for Saint Joseph's from 1974 to 1978. Saint Joseph's Basketball Hall of Fame." },
  { name: "Tracy Peal", pos: "Guard", honors: [], note: "94 college games and 504 points at Penn State and Delaware, 1979-80 to 1983-84. Named among the program's greats at its centennial." },
  { name: "Dave Sysko", classOf: 1960, pos: "", honors: ["All-State first team, 1960", "Salesianum Alumni Hall of Fame, 2024"], note: "1,269 points and 630 rebounds for Delaware. Scored 45 against Lafayette and averaged 23.9 in 1963-64. Honorable mention All-American." },
  { name: "Tommy Hall", classOf: 1958, pos: "", honors: ["All-State first team, 1958", "Captain of the 1958 city champions", "Salesianum Alumni Hall of Fame, 2010"], note: "Played football at Minnesota and in the NFL for Detroit, Minnesota and New Orleans." },
  { name: "Bruce Kelleher", classOf: 1957, pos: "Guard", honors: ["Salesianum Alumni Hall of Fame, 2022"], note: "68 games and 854 points for Maryland from 1959-60 to 1961-62, 12.6 a game." },
  { name: "Rex Gardecki", classOf: 1938, pos: "", honors: ["All Catholic first team, 1936 and 1937", "Delaware Basketball Hall of Fame, class of 2024", "Salesianum Alumni Hall of Fame, 2022"], note: "High school All-American. Scored 7 in the 1937 league final at the Palestra." },
  { name: "Charles Noonan", classOf: 1934, pos: "", honors: ["All Catholic first team, 1934", "Salesianum Alumni Hall of Fame, 2004"], note: "Started for Villanova as a sophomore. Landed at Omaha Beach on D-Day and received the Bronze Star. The league's list prints him as John Noonan." },
  { name: "Fran Walsh", classOf: 1928, pos: "", honors: ["All Catholic first team, 1928", "Delaware Sports Hall of Fame, 1991"], note: "Coached the Sals to 21-3 in 1934-35." },
  { name: "Kevin Reilly", classOf: 1969, pos: "", honors: ["Co-captain"], note: "Played football at Villanova and in the NFL for Philadelphia and New England. Emcee of the program's centennial dinner in 2012." },
  { name: "Ethan Hinds", classOf: 2021, pos: "Guard", honors: ["All-State third team, 2021"], note: "24 points in the 2021 state quarterfinal. Four seasons at Catholic University, 2021-22 to 2024-25." },
  { name: "Lou DiMascio", pos: "", honors: ["Delaware Basketball Hall of Fame, class of 2024"], note: "A two sport star at Salesianum who coached Ursuline to two state titles." },
  { name: "Taylor Trevisan", classOf: 2009, pos: "", honors: ["Head coach since 2018-19"], note: "Saint Joseph's, then 14.5 points and 6.3 rebounds a game at Chestnut Hill in 2013-14." },
];

// The Salesianum Alumni Hall of Fame, the basketball names on it.
export const hall = [
  { name: "Charles Noonan", role: "Class of 1934", inducted: 2004 },
  { name: "Tommy Hall", role: "Class of 1958", inducted: 2010 },
  { name: "Rev. John Birkenheuer", role: "Head coach, 1948 to 1957", inducted: 2014 },
  { name: "Mike Gallagher", role: "Class of 1969. Head coach, 1988 to 2012", inducted: 2014 },
  { name: "Francis \"Mike\" McCall", role: "Class of 1924. Head coach, 1933-34", inducted: 2016 },
  { name: "Rex Gardecki", role: "Class of 1938", inducted: 2022 },
  { name: "Jim Hagan", role: "Class of 1946. Head coach, 1957 to 1964", inducted: 2022 },
  { name: "Bruce Kelleher", role: "Class of 1957", inducted: 2022 },
  { name: "Dave Sysko", role: "Class of 1960", inducted: 2024 },
];
