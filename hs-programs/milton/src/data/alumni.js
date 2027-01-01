// ALUMNI: playing now, the pros, and the players a visitor expects to find.
// Written by _work/build_data.py from the 25 alumni rows in research/data.json.
// A class year is shown only where a roster or an article gives it. A player's latest line is left
// out when it was a scoreless night: the season line stands instead.

// FACES: one entry per person, keyed by the name exactly as the lists below spell it.
export const portraits = {
  "Jordan Loyd": {"src": "/photos/alumni/jordan-loyd.jpg", "pos": "50% 12%", "from": "commons", "author": "Zafer", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "url": "https://commons.wikimedia.org/wiki/File:Jordan_Loyd_3_Anadolu_Efes_Euroleague_20260929_(2)_(cropped).JPG"},
  "Alex O'Connell": {"src": "/photos/alumni/alex-oconnell.jpg", "pos": "50% 10%", "from": "commons", "author": "Sandro Halank", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "url": "https://commons.wikimedia.org/wiki/File:2025-11-08_ALBA_Berlin_gegen_Syntainics_MBC_(Basketball-Bundesliga_2025-26)_by_Sandro_Halank%E2%80%93118.jpg"},
  "Shannon Scott": {"src": "/photos/alumni/shannon-scott.jpg", "pos": "50% 12%", "from": "commons", "author": "Sandro Halank", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "url": "https://commons.wikimedia.org/wiki/File:2022-04-22_ALBA_Berlin_gegen_Brose_Bamberg_(Basketball-Bundesliga_2021-22)_by_Sandro_Halank%E2%80%93009.jpg"},
};

// The date the "latest line" column was last checked.
export const alumniAsOf = "2027-01-01";

export const college = [
  {"name": "Kanaan Carlyle", "school": "Florida Atlantic", "level": "NCAA Division I", "pos": "G", "year": "Sr.", "line": "33 points, 3 rebounds, 2 assists vs Charlotte", "lineDate": "2026-12-31", "season": "20.9 points, 4.4 rebounds, 2.9 assists per game in 14 games", "note": "At Milton from 2019-20 to 2021-22. Scored 15 in the 2021 state final"},
  {"name": "Daniel Ogunyemi", "classOf": 2025, "school": "Yale", "level": "NCAA Division I", "pos": "F", "year": "So.", "line": "7 points, 4 rebounds at San Francisco", "lineDate": "2026-12-29", "season": "8.4 points, 7.0 rebounds per game in 15 games"},
  {"name": "Anthony Gause", "classOf": 2024, "school": "Prairie View A&M", "level": "NCAA Division I", "pos": "G", "year": "So.", "line": "17 points, 3 rebounds, 4 assists at Texas A&M", "lineDate": "2026-12-29", "season": "9.1 points, 1.9 assists per game in 9 games"},
  {"name": "Jaydon Cole", "classOf": 2025, "school": "Coastal Georgia", "level": "NAIA", "pos": "G", "year": "So.", "line": "7 points, 3 rebounds, 3 assists vs Brewton-Parker", "lineDate": "2026-12-30", "season": "6.7 points, 2.8 rebounds per game in 13 games"},
  {"name": "Chase Cormier", "classOf": 2022, "school": "The Citadel", "level": "NCAA Division I", "pos": "G", "year": "Sr.", "line": "", "lineDate": "", "season": "5.9 points per game in 15 games"},
  {"name": "Josh Dixon", "classOf": 2025, "school": "Georgia Southern", "level": "NCAA Division I", "pos": "G", "year": "So.", "line": "", "lineDate": "", "season": "4.9 points per game in 16 games"},
  {"name": "Kendall Campbell", "school": "East Tennessee State", "level": "NCAA Division I", "pos": "F", "year": "Sr.", "line": "", "lineDate": "", "season": "4.1 points, 2.9 rebounds per game in 16 games", "note": "On the 2021 state champions"},
];

export const pros = [
  {"name": "Bruce Thornton", "classOf": 2022, "league": "NBA", "team": "Houston Rockets", "detail": "Ohio State's all time leading scorer with 2,164 points and its first four time captain. Picked 31st in the 2026 NBA Draft and signed by Houston on July 7, 2026. On assignment with the Rio Grande Valley Vipers of the G League", "line": "35 points, 13 rebounds for Rio Grande Valley at Santa Cruz (G League)", "lineDate": "2026-12-27", "url": "https://www.nba.com/rockets/news/rockets-sign-rookie-bruce-thornton"},
  {"name": "Jordan Loyd", "classOf": 2011, "league": "NBA, EuroLeague", "team": "Olympiacos", "detail": "Furman and Indianapolis, then the Toronto Raptors in 2018-19. Since then Valencia, Crvena zvezda, Zenit Saint Petersburg, AS Monaco, Maccabi Tel Aviv and Anadolu Efes. Signed with Olympiacos on December 27, 2026", "url": "https://en.wikipedia.org/wiki/Jordan_Loyd"},
  {"name": "Alex O'Connell", "classOf": 2017, "league": "Germany, G League", "team": "ALBA Berlin", "detail": "Duke and Creighton, then the Stockton Kings, Reyer Venezia and the Westchester Knicks. With ALBA Berlin since 2025", "url": "https://en.wikipedia.org/wiki/Alex_O%27Connell_(basketball)"},
  {"name": "Shannon Scott", "classOf": 2011, "league": "G League, overseas", "detail": "Four seasons at Ohio State, then the G League with Raptors 905 and Long Island and clubs in Greece, Venezuela, Lithuania, Germany, Australia and Taiwan. Retired in August 2025", "url": "https://en.wikipedia.org/wiki/Shannon_Scott"},
];

export const greats = [
  {"name": "Bruce Thornton", "classOf": 2022, "pos": "Guard", "honors": ["State champion, 2021", "AJC all-classification Player of the Year, 2022", "Gatorade Georgia Player of the Year, 2022", "Class AAAAAAA Player of the Year, 2021 (Sandy's Spiel)", "Jersey retired December 16, 2025"], "note": "Started all 120 games of his four seasons, in which Milton went 96-24, and left as the school's leader in points and assists. Averaged 17.2 points and 7.5 assists as a senior."},
  {"name": "Shannon Scott", "classOf": 2011, "pos": "Guard", "honors": ["State champion, 2010", "McDonald's All-American, 2011", "Mr. Georgia Basketball, 2011", "AJC All-State second team, 2010"], "note": "Scored 16 in the 2011 state final. Played 143 games at Ohio State."},
  {"name": "Jordan Loyd", "classOf": 2011, "pos": "Guard", "honors": ["State champion, 2010"], "note": "A senior guard on the 2010-11 team that went 29-3."},
  {"name": "Julian Royal", "classOf": 2011, "pos": "Forward", "honors": ["State champion, 2010", "AJC All-State first team, 2010"], "note": "Made two free throws with no time on the clock to beat Norcross 52-51 in the 2010 state quarterfinal. Played at Georgia Tech and George Mason."},
  {"name": "Dai-Jon Parker", "classOf": 2011, "pos": "Guard", "honors": ["State champion, 2010", "AJC All-State honorable mention, 2010"], "note": "Played 92 games at Vanderbilt."},
  {"name": "Evan Nolte", "classOf": 2012, "pos": "Forward", "honors": ["State champion, 2010 and 2012", "Beach Ball Classic Most Valuable Player, 2011", "AJC All-State honorable mention, 2010"], "note": "Scored 30 on 9 of 11 shooting in the 2012 state quarterfinal. Played 134 games at Virginia."},
  {"name": "Shaquille Johnson", "classOf": 2012, "pos": "Guard", "honors": ["State champion, 2012", "Beach Ball Classic all-tournament team, 2011"], "note": "23 points, 6 rebounds and 3 blocks in the 2012 state final. Played at Auburn and Longwood."},
  {"name": "Charles Mann", "classOf": 2012, "pos": "Guard", "honors": [], "note": "Played 132 games at Georgia and averaged 10.7 points. Now on Georgia's staff as Director of Player Development."},
  {"name": "Tevin Glass", "pos": "Forward", "honors": ["Beach Ball Classic all-tournament team, 2011"], "note": "Played at Wichita State and East Tennessee State."},
  {"name": "Alex O'Connell", "classOf": 2017, "pos": "Guard", "honors": [], "note": "Scored 49 at St. Francis on December 20, 2016, the highest total any source prints for a Milton player. Played at Duke and Creighton."},
  {"name": "Chris Lewis", "pos": "Forward", "honors": [], "note": "Played 116 games at Harvard from 2016-17 to 2019-20 and averaged 10.7 points."},
  {"name": "Kyrin Galloway", "pos": "Forward", "honors": [], "note": "Played 127 games at UNC Greensboro from 2016-17 to 2019-20."},
  {"name": "Mo Lewis", "pos": "Forward", "honors": [], "note": "Played at Navy in 2016-17 and 2017-18."},
  {"name": "Zach Hodskins", "pos": "Guard", "honors": [], "note": "Played at Florida in 2014-15 and 2015-16."},
  {"name": "L.T. Overton", "pos": "Center", "honors": ["State champion, 2021", "Class AAAAAAA Best Rebounder, 2021 (Sandy's Spiel)"], "note": "12 points and 9 rebounds in the 2021 state final, with three straight baskets for the lead. Went on to play college football at Texas A&M and Alabama."},
  {"name": "Broc Bidwell", "classOf": 2021, "pos": "Guard", "honors": ["State champion, 2021", "All-Region second team, 2021 (Sandy's Spiel)"], "note": "Played at Campbell."},
  {"name": "Josh Dixon", "classOf": 2025, "pos": "Guard", "honors": ["Region 6-AAAAAAA Player of the Year, 2024 (Sandy's Spiel)", "All-State first team, 2024 and 2025 (Sandy's Spiel)"], "note": "Passed 1,500 career points as a junior, per his college signing release. Now at Georgia Southern."},
  {"name": "Daniel Ogunyemi", "classOf": 2025, "pos": "Forward", "honors": ["Region 7-AAAAA Player of the Year and Defensive Player of the Year, 2025 (Sandy's Spiel)"], "note": "Now at Yale."},
];

// No hall of fame list for the program was found.
export const hall = [];
